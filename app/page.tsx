
import { Signin } from './signin/page'

export default function page() {
  return (
    <div className=' '>
      <div className='grid grid-cols-2 items-center justify-center'>
        {/* leftside */}
        <div className='bg-green-300 w-full h-screen flex items-center justify-center'>
          <h1>left side</h1>
        </div>


        {/* right side  */}
        <div className='flex items-center justify-center'>
          <Signin />
        </div>
      </div>
    </div>
  )
}
