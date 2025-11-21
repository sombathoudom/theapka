import { NavLink } from "react-router";
export default function Home() {
  return (
    <section className="bg-[url('assets/boat.jpg')] bg-cover bg-center bg-fixed h-screen">
      <div className="flex flex-col justify-center items-center h-screen space-y-6">
        <div className="text-center space-y-6 md:items-center mr-[300px]">
          <p className="text-3xl moulpali-regular font-bold">
            សិរីមង្គលអាពាហ៍ពិពាហ៍
          </p>
          <p className="text-3xl moulpali-regular font-bold">សម្បត្តិឧត្តម</p>
          <p className="text-3xl moulpali-regular font-bold">លីណា</p>
          <p className="text-3xl moulpali-regular font-bold">សូមគោរពអញ្ញើញ</p>
          <NavLink
            to="/invitation"
            className="w-24 h-12 bg-gray-500 text-white shadow-md rounded-2xl"
          >
            click me
          </NavLink>
        </div>
      </div>
    </section>
  );
}
