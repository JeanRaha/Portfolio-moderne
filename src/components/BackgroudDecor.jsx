import React from "react";


export default function BackgroundDecor() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none">
      {/* Grid lines */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Blobs */}
      <div className="absolute -top-48 -left-48 w-[520px] h-[520px] bg-indigo-500/20 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-48 w-[420px] h-[420px] bg-fuchsia-500/20 rounded-full blur-3xl" />
    </div>
  );
}


// export default function BackgroundDecor() {
//   return (
//     <div className="absolute bg-fixed inset-0 overflow-hidden pointer-events-none">
//       {/* Grid lines */}
//       <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0d_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0d_1px,transparent_1px)] bg-[size:64px_64px]" />

//       {/* Blobs */}
//       <div className="absolute -top-48 -left-48 w-[520px] h-[520px] bg-indigo-500/20 rounded-full blur-3xl" />
//       <div className="absolute top-1/3 -right-48 w-[420px] h-[420px] bg-fuchsia-500/20 rounded-full blur-3xl" />
//     </div>
//   );
// }
