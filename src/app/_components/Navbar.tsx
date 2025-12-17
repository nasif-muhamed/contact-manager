import Link from 'next/link';
import LogoutButton from './LogoutButton';
import { getSessionCookie } from '../_lib/session';

const Navbar = async () => {
  const session = await getSessionCookie();
  return (
    <nav className='bg-white shadow-sm'>
      <div className='container mx-auto p-4 flex justify-between items-center'>
        <Link href='/' className='text-xl font-bold text-blue-600'>
          Contact Manager
        </Link>
        <div className='flex space-x-4'>
          {session ? (
            <>
              <Link href='/contact' className='text-gray-700 hover:text-blue-600'>
                My Contacts
              </Link>
              <LogoutButton/>
            </>
          ) : (
            <>
              <Link href='/login' className='text-gray-700 hover:text-blue-600'>
                Login
              </Link>
              <Link href='/register' className='text-gray-700 hover:text-blue-600'>
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar