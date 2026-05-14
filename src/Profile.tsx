export interface ProfileProps {
  user?: { name: string; email: string };
}

export default function Profile({ user = { name: 'Jane Doe', email: 'jane@example.com' } }: ProfileProps) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold text-slate-800">Profile</h2>

      <div className="mt-4 bg-white border border-slate-200 rounded p-4 max-w-sm">
        <p className="text-sm text-slate-500">Name</p>
        <p className="font-medium text-slate-800">{user.name}</p>

        <p className="text-sm text-slate-500 mt-3">Email</p>
        <p className="font-medium text-slate-800">{user.email}</p>
      </div>
    </div>
  );
}
