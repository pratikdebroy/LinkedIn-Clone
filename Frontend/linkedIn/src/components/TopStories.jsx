import react from 'react'

const TopStories = ({ news, time, readers }) => {
  return (
   <div className="w-full p-4 border-b border-gray-200 hover:bg-gray-100 cursor-pointer transition ">
      <h2 className="text-[14px] font-semibold text-gray-800">
        {news}
      </h2>
      <p className="text-gray-500 text-sm mt-1">
        {time} • {readers} readers
      </p>
    </div>
  );
};

export default TopStories;