import { useState } from "react";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");

  const [task, setTask] = useState([]);

  function formSubmit(e) {
    e.preventDefault();

    const copyTask = [...task]; // empty
    copyTask.push({ title, details }); //fill
    console.log(copyTask); //fill

    console.log(task); //fill task

    setTask(copyTask); //add dt in task task is fill now
    console.log("--------------------------------");

    console.log(title);
    setTitle("");

    console.log(details);
    setDetails("");

    console.log("form submitted successfully.....!!!!!!!!");
  }

  // ---------------------------cd

  const deleteNote = (idx) => {
    const copyTask = [...task];
    console.log('delete index obj is GIVEN- '+ idx);
    console.log(copyTask[idx ]);
    copyTask.splice(idx,1);
    setTask(copyTask);
    console.log("Noted delted successfully !!!");
  };
  // ------------------------------------------------------------------------------------------------------------------------

  return (
    <div className="h-screen lg:flex bg-black text-white">
      <form
        onSubmit={(e) => {
          formSubmit(e);
        }}
        className="flex gap-4 lg:w-1/2 p-10 flex-col items-start"
      >
        <div className="w-full flex justify-center mb-4 text-4xl font-bold ">
          <h1>Write Notes</h1>
        </div>

        {/*  TITLE*/}
        <input
          className="px-5 w-full font-medium py-2 border-2 outline-none rounded "
          type="text"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
          }}
          placeholder="Enter Notes Heading "
        />

        {/*  TEXTAREA*/}
        <textarea
          className="px-5 w-full font-medium h-32 py-2 items-start border-2 outline-none rounded"
          type="text"
          value={details}
          onChange={(e) => {
            setDetails(e.target.value);
          }}
          placeholder="Write details here.."
        />
        <button className="cursor-pointer active:scale-95 rounded-2xl font-bold bg-green-500 w-full py-2 text-black px-5 py-2 border-4 rounded">
          Add Notes
        </button>
      </form>

      {/* ---------------------------------------------------------------- */}
      <div className="lg:w-1/2 lg:border-l-8 lg:bg-gray-900 p-10">
        <h1 className="text-3xl font-bold">Recent Notes</h1>

        <div className=" flex flex-wrap items-start justify-start gap-10 mt-10 h-full overflow-auto ">
          {task.map(function (ele, idx) {
            return (
              <div
                key={idx}
                className="flex flex-col justify-between items-start  relative overflow-auto bg-white text-black h-52 bg-center w-40 pt-5 pl-3 pb-2 rounded-xl"
                style={{
                  backgroundImage:
                    "url('https://png.pngtree.com/background/20210715/original/pngtree-creative-yellow-ring-mounted-notebook-design-background-picture-image_1298329.jpg')",
                  backgroundSize: "115% 115%",
                  background: "cover",
                  backgroundPosition: "center 70%",
                  // backgroundRepeat: "no-repeat",
                }}
              >
                <div>
                  <h1 className="leading-tight text-xl font-bold border-b-gray-2">
                    {ele.title}
                  </h1>
                  <p className="mt-2 leading-tight text-gray-800">
                    {ele.details}
                  </p>
                </div>
                <div className="w-full flex justify-center ">
                  <button
                    onClick={()=>deleteNote(idx)}
                    className=" cursor-pointer bg-red-700 font-bold mt-2 rounded-md active:scale-95 px-2 text-black border-2 "
                  >
                    Delete
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
