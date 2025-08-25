import React, { Component } from 'react'
import "../style/subjectlist.css"
interface Subject  {
    id: number,
    name: string,
}
export default class SubjectList extends Component {
    state = {
        subject :[
            {id: 1, name: "Toán"},
            {id: 2, name: "Văn"},
            {id: 3, name: "Anh"},
            {id: 4, name: "Hoá"},
            {id: 5, name: "Sinh"},
        ]as Subject[],
    }
  render() {
    const {subject} = this.state;
    return (
      <div>
        <h3>📚Danh sách các môn học</h3>
        <ul>
            {subject.map((sub) => (
            <li key = {sub.id}>{sub.name}</li>
        ))}
        </ul>
        
      </div>
    )
  }
}
