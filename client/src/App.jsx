import { useEffect, useState } from 'react'
import './App.css'
import axios from 'axios'

function App() {

  const [users, setUsers] = useState([])

  const allUsers = async () => {
    try {

      const response = await axios.get("http://localhost:5000/api/users")
      setUsers(response.data.data)
      console.log("User Data : ", response.data.data);

    } catch (error) {
      console.log("Error occurred : ", error);

    }


  }

  useEffect(() => {
    allUsers()


  }, [])

  return (
    <>



      {
        users.map((user) => (
          <div>
            <div key={user._id}>{user.name}  -  {user.email}</div>

          </div>
        ))
      }


    </>
  )
}

export default App
