import React, { useEffect, useState } from 'react'

const CountUserEffect = () => {
  // const [number, setNumber] = useState(0);
  // const [name, setName] = useState("");
  const [task, setTask] = useState("");
  const [state, setState] = useState({
    savedTask: "",
    saved: false,
  });

  useEffect(() => {
    console.count("useEffectです");
  }, [state.savedTask])

  const addTask = () => {
    setState((prev) => ({ ...prev, savedTask: task }));
  };

  const saveTask = () => {
    setState((prev) => ({ ...prev, saved: true }));
  };
  console.count("レンダリングしました");

  return (
    <>
      <div>
        <input type="text" onChange={(e) => setTask(e.target.value)} />
        <button onClick={addTask}>追加</button>
        <button onClick={saveTask}>保存</button>
        <div>{`(タスク：${state.savedTask}) (保存：${state.saved})`}</div>
      </div>
      {/* <div>
        <button onClick={() => setNumber((num) => num + 1)}>+</button>
        <p>{number}</p>
      </div>
      <div>
        <input onChange={(e) => setName(e.target.value)} />
        <p>{name}</p>
      </div> */}
    </>
  )
}

export default CountUserEffect
