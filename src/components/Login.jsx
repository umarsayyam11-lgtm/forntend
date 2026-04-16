import React, { useState } from 'react'

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  })
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage('')
    setError('')

    try {
      const response = await fetch('http://localhost:3000/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
        }),
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data?.message || 'Login failed')
      }

      setMessage(data?.message || 'Login successful')
      setFormData({ email: '', password: '' })
    } catch (err) {
      setError(err.message || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }
  
  return (       
    <div className='flex items-center justify-center min-h-screen bg-gray-500'>
      
      <div className='relative bg-white rounded-lg p-5 w-80 '>

        <button
          onClick={() => setOpen(false)}
          className='absolute top-2 right-3 text-black hover:text-red-600 text-xl font-bold'
        >
          X
        </button>

        <h2 className='text-3xl font-bold text-center mb-4'>
          Login
        </h2>

        <form>
          <input 
            type="name"
            placeholder='Name'
            className='w-full p-2 mb-3 border rounded'
          />
          
          <input 
            type="email"
            placeholder='Email'
            className='w-full p-2 mb-3 border rounded'
          />

          <input 
            type="password"
            placeholder='Password'
            className='w-full p-2 mb-3 border rounded'
          />

          
        </form>

        <button className='w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600'>
          Login
        </button>
        <p className='text-center  text-black mt-2 text-xxs'>
          Forget password / 
          <a className='text-blue-600 hover:text-green-600'>Signup</a>
           </p>

      </div>
    </div>
  )
}

export default Login