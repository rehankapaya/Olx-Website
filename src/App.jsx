import React from 'react'

export default function App() {
  let students = [

    {
      id: 1,
      name: "Muhammad Rehan",
      age: 23,
      isMarried: true
    },
    {
      id: 2,
      name: "Muhammad Farhan",
      age: 22,
      isMarried: false
    },
    {
      id: 3,
      name: "Sara Rizwan",
      age: 23,
      isMarried: true
    },
    {
      id: 4,
      name: "Muhammad Shakir",
      age: 22,
      isMarried: false
    }
  ]

  let name = "Muhammad Rehan"
  return (
    <div>
      <div className="cards">




        {/* ()=>{}  */} arrow function
        {
          students.map((std) => {
            return<div className="card">
              <h1>Student Name: {std.name}</h1>
              <h2>Student Age: {std.age}</h2>
              isMarried<input type="checkbox" checked={std.isMarried} name="" id="" />

            </div>
          })
        }



      </div>
    </div>
  )
}
