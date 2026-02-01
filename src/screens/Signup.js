// import React , {useState} from 'react'
// import { Link } from 'react-router-dom'

// export default function Signup() {


//   const {creditials, setCredentials} = useState({name:"", email:"", password:"",geolocation:""})

//   const handleSubmit = (e) => {
//     e.preventDefault()
//     const Response = fetch("http://localhost:5000/api/CreateUser", {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify({
//         name: e.target.name.value,
//         email: e.target.email.value,
//         password: e.target.password.value
//       })  
//     })
//     console.log("Form submitted")
//   }


//   const onChange = (event) => {
//     setCredentials({...creditials, [event.target.name]: event.target.value})
//   }
//   return (
//     <>
//       <div className="container">
//         <form onSubmit={handleSubmit}>

//           <div className="mb-3">
//             <label htmlFor="name" className="form-label">Name</label>
//             <input type="text" className="form-control" name="name" value={creditials.name} onChange={onChange} />
//           </div>

//           <div className="mb-3">
//             <label htmlFor="email" className="form-label">Email address</label>
//             <input
//               type="email"
//               className="form-control"
//               name='email' value={creditials.email} onChange={onChange}
//             />
//             <div className="form-text">
//               We'll never share your email with anyone else.
//             </div>
//           </div>

//           <div className="mb-3">
//             <label htmlFor="password" className="form-label">Password</label>
//             <input
//               type="password"
//               className="form-control"
//               name='password' value={creditials.password} onChange={onChange}
//             />
//           </div>

//            <div className="mb-3">
//             <label htmlFor="geolocation" className="form-label">address</label>
//             <input
//               type="text"
//               className="form-control"
//               name='geolocation' value={creditials.geolocation} onChange={onChange}
//             />
//           </div>

//           <button type="submit" className="m-3 btn btn-success">
//             Submit
//           </button>

//           <Link to="/login" className="m-3 btn btn-danger">
//             Already a User
//           </Link>

//         </form>
//       </div>
//     </>
//   )
// }

import React, { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Signup() {

  const [credentials, setCredentials] = useState({
    name: "",
    email: "",
    password: "",
    geolocation: ""
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    const response = await fetch("http://localhost:5000/api/CreateUser", {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        name: credentials.name,
        email: credentials.email,
        password: credentials.password,
        geolocation: credentials.geolocation
      })
    })

    const json = await response.json()
    console.log(json)

    if (json.success) {
      alert("User created successfully")
    } else {
      alert("Error creating user")
    }
  }

  const onChange = (event) => {
    setCredentials({
      ...credentials,
      [event.target.name]: event.target.value
    })
  }

  return (
    <>
      <div className="container">
        <form onSubmit={handleSubmit}>

          <div className="mb-3">
            <label className="form-label">Name</label>
            <input
              type="text"
              className="form-control"
              name="name"
              value={credentials.name}
              onChange={onChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Email address</label>
            <input
              type="email"
              className="form-control"
              name="email"
              value={credentials.email}
              onChange={onChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-control"
              name="password"
              value={credentials.password}
              onChange={onChange}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Address</label>
            <input
              type="text"
              className="form-control"
              name="geolocation"
              value={credentials.geolocation}
              onChange={onChange}
            />
          </div>

          <button type="submit" className="m-3 btn btn-success">
            Submit
          </button>

          <Link to="/login" className="m-3 btn btn-danger">
            Already a User
          </Link>

        </form>
      </div>
    </>
  )
}
