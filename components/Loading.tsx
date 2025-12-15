import { ClipLoader } from "react-spinners";

const Loading = () => {
  return (
    <div className="h-lvh w-lvw flex items-center justify-center">
      <ClipLoader color="#9929fb" size={100} />
    </div>
  );
};

export default Loading;
