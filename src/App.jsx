import React from 'react'
import Section1 from './components/Section1/Section1'

const user = [
  {
    img:"https://plus.unsplash.com/premium_photo-1672691612717-954cdfaaa8c5?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:"",
    color:"lightseagreen",
    tag:"Satisfied"
  },
  {
    img:"https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:"",
    color:"black",
    tag:"Underserved"
  },
  {
    img:"https://images.unsplash.com/photo-1556157382-97eda2d62296?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:"",
    color:"orange",
    tag:"Underbanked"
  },
  {
    img:"https://images.unsplash.com/photo-1522152302542-71a8e5172aa1?q=80&w=708&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    intro:"",
    color:"royalblue",
    tag:"Overbanked"
  }
]
const App = () => {
  return (
    <div>
      <Section1 user={user} />
    </div>
  )
}

export default App
