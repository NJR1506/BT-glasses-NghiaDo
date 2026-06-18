import { useState } from "react";

export default function ListKey() {
  const [fruits, setFruits] = useState([
    { id: 1, name: "Apple" },
    { id: 2, name: "Orane" },
    { id: 3, name: "Banana" },
  ]);

const renderListFruit = () => {
    const listLi = fruits.map((fruit) => {
        return(
            <li key={fruit.id}>
                id:{fruit.id} - name:{fruit.name}
            </li>
        );
    });
    return listLi;
};

const renderTbody = () => {
    return fruits.map((fruit)=> {
        return(
            <tr>
                <th>{fruit.id}</th>
                <th>{fruit.name}</th>
            </tr>
        )
    })
}


  return (
    <div>
      <h1>ListKey</h1>
      <ul>
      </ul>
      <table>
        <thead>
            <tr>
                <th>Id</th>
                <th>Name</th>
                
            </tr>
        </thead>
        <tbody>
            {renderTbody()}
        </tbody>
      </table>
    </div>
  );
}
