import { useEffect, useState } from "react";
import { CreateMessage, deleteMessage, getAllmessage } from "../api/api";

export default function CrudUI() {
  const [isReloade, setIsReloade] = useState(true);
  const [allMessage, setAllMessage] = useState([]);
  const [message,setMessage] = useState('')
  useEffect(() => {
    const fetchMessageData = async () => {
      const responce = await getAllmessage();
      setAllMessage(responce || []);
    };
    fetchMessageData();
    setIsReloade(false);
  }, [isReloade]);

  const addMessage = async()=>{
    await CreateMessage(message)
    setIsReloade(true)
  }
  
  const Delete = async (id:string)=>{
    await deleteMessage(id);
    setIsReloade(true);
  }
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 flex flex-col gap-5">
        <h1 className="text-2xl font-bold text-center text-gray-800">
          CRUD UI 
        </h1>

        {/* Create / Update UI */}
        <div className="flex gap-2">
          <input
            onChange={(e)=>setMessage(e.target.value)}
            value={message}
            placeholder="Enter item"
            className="flex-1 p-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button onClick={addMessage} className="px-4 rounded-lg bg-blue-500 text-white font-medium hover:bg-blue-600 transition">
            Add 
          </button>
        </div>

        {/* Read UI */}
        <ul className="space-y-3">
          {allMessage.length == 0 ? (
            <div className="text-center text-gray-500 py-6">
              No data available
            </div>
          ) : (
            allMessage.map((message: { message: string; id: string }) => (
              <li
                key={message?.id}
                className="flex items-center justify-between bg-gray-50 p-3 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <span className="text-gray-700 text-sm">
                  {message?.message}
                </span>

                <div className="flex gap-2">
                  <button className="px-3 py-1 text-sm rounded-md bg-yellow-400 text-white hover:bg-yellow-500 transition">
                    Edit
                  </button>
                  <button  onClick={()=>Delete(message?.id)} className="px-3 py-1 text-sm rounded-md bg-red-500 text-white hover:bg-red-600 transition">
                    Delete
                  </button>
                </div>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
