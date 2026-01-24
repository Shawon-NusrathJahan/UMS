import { Icon } from "@iconify/react";
import { Link } from "react-router-dom";

export default function AuthLayout({ children, title }) {
  return (
  <div className="h-screen overflow-hidden flex items-center justify-center bg-slate-200 px-6">
    <div className="bg-indigo-50 w-full max-w-lg rounded-xl px-10 py-6 shadow-lg">

      {/* Logo er jonno "$ npm install @iconify/react" run koro in bash */} 
<div className="flex items-center justify-center gap-2 mb-3">
  <Icon
            icon="lucide:graduation-cap"
            width="18"
            className="text-gray-700"
          />
  <h2 className="text-lg font-semibold tracking-wide text-gray-700">
    UMS-TOOLS
  </h2>
</div>

      {title && (
        <h1 className="text-xl font-medium text-gray-700 text-center mb-4">
          {title}
        </h1>
      )}




    <div className="bg-indigo-700 rounded-lg p-6">
      {children}
    </div>

    <div className="mt-4 text-center text-xs text-indigo-100">
      <Link to="/" className="hover:underline">
        Back to Home
      </Link>
    </div>
  </div>
</div>

  );
}



//prev one
// import { Link, Outlet } from "react-router-dom";
// export default function AuthLayout() {
//   return (
//     <div className="min-h-screen flex flex-col md:flex-row">
//       {/* Left: Image / Branding */}
//       {/* <div
//         className="hidden md:flex md:w-1/2 bg-cover bg-center"
//         style={{
//           backgroundImage:
//             "url('https://images.unsplash.com/photo-1596495577886-d920f1c6aa6f?auto=format&fit=crop&w=800&q=80')",
//         }}
//       /> */}

//       {/* Right: Auth Content */}
//       {/* <div className="flex flex-1 items-center justify-center p-6 md:p-12 bg-base-100">
//         <div className="w-full max-w-md">

//           {/* PAGE CONTENT GOES HERE */}
//           {/* <Outlet /> */}

//           {/* Footer inside auth */}
//           {/* <div className="mt-8 text-sm text-gray-500 text-center">
//             &copy; {new Date().getFullYear()} UMS. All rights reserved.
//           </div> */}

//           {/* <div className="mt-2 text-center text-gray-500 text-xs">
//             <Link to="/" className="hover:underline">
//               Back to Home
//             </Link>
//           </div> */}

//         {/* </div>
//       </div>
//     </div>
//   );
// } */}
