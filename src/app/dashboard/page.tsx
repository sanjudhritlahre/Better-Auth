import { auth } from '@/lib/auth';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';

const Dashboard = async () => {

  const session = await auth.api.getSession({
    headers: await headers(), // You need to pass the headers object.
  });

  console.log('session', session);

  if (!session) {
    redirect('/auth/signin');
  }

  return <div>Welcome, {session.user.name}!</div>;
}

export default Dashboard