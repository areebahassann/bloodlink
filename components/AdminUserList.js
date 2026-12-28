"use client";

import { useState } from "react";

const roles = ["user", "worker", "admin"];

export default function AdminUserList({ initialUsers, currentUserId }) {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");

  async function changeRole(id, role) {
    setError("");
    try {
      const res = await fetch(`/api/admin/users/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not change role");
      setUsers(users.map((u) => (u.id === id ? { ...u, role } : u)));
    } catch (err) {
      setError(err.message);
    }
  }

  async function deleteUser(id) {
    if (!confirm("Delete this user? This cannot be undone.")) return;
    setError("");
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not delete user");
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  const shown = users.filter((u) => {
    const text = search.toLowerCase();
    return (
      u.name.toLowerCase().includes(text) || u.email.toLowerCase().includes(text)
    );
  });

  return (
    <div>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search users by name or email"
        className="mb-4 w-full rounded-lg border px-4 py-2 outline-none focus:border-brand-600"
      />

      {error && <p className="mb-4 rounded-lg bg-brand-50 p-3 text-brand-700">{error}</p>}

      <div className="overflow-x-auto rounded-xl border bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-gray-50 text-gray-600">
            <tr>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Email</th>
              <th className="px-4 py-3">City</th>
              <th className="px-4 py-3">Blood</th>
              <th className="px-4 py-3">Role</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {shown.map((u) => {
              const isMe = u.id === currentUserId;
              return (
                <tr key={u.id} className="border-t">
                  <td className="px-4 py-3 font-semibold">
                    {u.name} {isMe && <span className="text-xs text-gray-400">(you)</span>}
                  </td>
                  <td className="px-4 py-3">{u.email}</td>
                  <td className="px-4 py-3">{u.city || "-"}</td>
                  <td className="px-4 py-3">{u.blood_group || "-"}</td>
                  <td className="px-4 py-3">
                    <select
                      value={u.role}
                      disabled={isMe}
                      onChange={(e) => changeRole(u.id, e.target.value)}
                      className="rounded border px-2 py-1 disabled:bg-gray-100"
                    >
                      {roles.map((r) => (
                        <option key={r} value={r}>
                          {r}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3">
                    {!isMe && (
                      <button
                        onClick={() => deleteUser(u.id)}
                        className="rounded bg-brand-600 px-3 py-1 font-semibold text-white hover:bg-brand-700"
                      >
                        Delete
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        {shown.length === 0 && (
          <p className="py-6 text-center text-gray-500">No users found.</p>
        )}
      </div>
    </div>
  );
}