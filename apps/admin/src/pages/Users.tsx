import React, { useState, useEffect } from 'react';
import { GlassBox } from '@gourmet/ui';
import { ApiClient } from '@gourmet/utils';

export const Users: React.FC = () => {
  const [users, setUsers] = useState<any[]>([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const client = new ApiClient('http://localhost:5001/api');
        const res: any = await client.get('/users');
        if (res.success) {
          setUsers(res.data);
        }
      } catch (err) {
        // Fallback stub list if not authenticated
        setUsers([
          { name: 'Mir Saif Ali', email: 'user@gourmet.com', role: 'customer', phone: '+15550144' },
          { name: 'Chef Administrator', email: 'admin@gourmet.com', role: 'admin', phone: '+15550199' }
        ]);
      }
    };
    fetchUsers();
  }, []);

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-8 border-b border-white/5 pb-4">
        <h1 className="font-display text-3xl font-semibold text-on-surface">Registered Members</h1>
        <span className="text-xs font-bold uppercase tracking-wider text-on-surface-variant">Manage Gourmet Membership Role</span>
      </div>

      <div className="flex flex-col gap-4">
        {users.map((u, index) => (
          <GlassBox key={index} intensity="medium" className="p-5 border border-white/5 flex justify-between items-center">
            <div className="flex flex-col gap-1">
              <h3 className="font-display text-base font-bold text-on-surface">{u.name}</h3>
              <span className="text-xs text-on-surface-variant">{u.email}</span>
            </div>
            <div className="text-right">
              <span className="bg-primary/10 text-primary-dim border border-primary/20 text-[10px] font-bold py-1 px-3 rounded-full uppercase tracking-wider">
                {u.role}
              </span>
              <p className="text-xs text-on-surface-variant mt-1.5">{u.phone || 'No phone number'}</p>
            </div>
          </GlassBox>
        ))}
      </div>
    </div>
  );
};

export default Users;
