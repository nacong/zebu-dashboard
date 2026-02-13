import Image from 'next/image';
import { auth } from '@/auth';

export default async function Profile() {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  return (
    <div 
      className="rounded-lg p-3 border"
      style={{ 
        background: 'linear-gradient(to right, #1f2937, #374151)',
        borderColor: '#4b5563'
      }}
    >
      <p className="text-sm font-semibold text-white truncate">
        {session.user.name}
      </p>
    </div>
  );
}