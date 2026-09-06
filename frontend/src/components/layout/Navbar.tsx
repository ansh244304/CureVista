// import { useEffect, useState } from "react";
// import {
//   Link,
//   useLocation,
//   useNavigate,
// } from "react-router-dom";

// import {
//   IconMenu2,
//   IconX,
//   IconChevronDown,
//   IconSearch,
//   IconUser,
//   IconLogout,
//   IconLayoutDashboard,
//   IconFileText,
// } from "@tabler/icons-react";

// import {
//   getSession,
//   logout,
// } from "../../api/authApi";

// // ==========================================
// // TYPES
// // ==========================================

// interface User {
//   id: string;
//   name: string;
//   email: string;
//   role: "PATIENT" | "DOCTOR" | "ADMIN";
//   image?: string;
// }

// interface SessionResponse {
//   user?: User;
//   session?: unknown;
// }

// interface NavSubItem {
//   name: string;
//   link: string;
// }

// interface NavItem {
//   name: string;
//   link: string;
//   dropdown?: NavSubItem[];
// }

// // ==========================================
// // NAVIGATION ITEMS
// // ==========================================

// const navItems: NavItem[] = [
//   {
//     name: "Home",
//     link: "/",
//   },

//   {
//     name: "Hospitals",
//     link: "/hospitals",
//   },

//   {
//     name: "Doctors",
//     link: "/doctors",
//   },

//   {
//     name: "Specialties",
//     link: "/specialties",
//     dropdown: [
//       {
//         name: "Cardiology",
//         link: "/specialties/cardiology",
//       },
//       {
//         name: "Neurology",
//         link: "/specialties/neurology",
//       },
//       {
//         name: "Orthopedics",
//         link: "/specialties/orthopedics",
//       },
//       {
//         name: "Pediatrics",
//         link: "/specialties/pediatrics",
//       },
//     ],
//   },

//   {
//     name: "About",
//     link: "/about",
//   },

//   {
//     name: "Contact",
//     link: "/contact",
//   },
// ];

// // ==========================================
// // COMPONENT
// // ==========================================

// export default function Navbar() {
//   const location = useLocation();
//   const navigate = useNavigate();

//   const [isMobileMenuOpen, setIsMobileMenuOpen] =
//     useState(false);

//   const [openDropdown, setOpenDropdown] =
//     useState<number | null>(null);

//   const [user, setUser] =
//     useState<User | null>(null);

//   const [loadingUser, setLoadingUser] =
//     useState(true);

//   // ==========================================
//   // GET CURRENT USER
//   // ==========================================

//   const loadUser = async () => {
//     try {
//       const data =
//         (await getSession()) as SessionResponse;

//       if (data?.user) {
//         setUser(data.user);
//       } else {
//         setUser(null);
//       }
//     } catch (error) {
//       console.error(
//         "Failed to get session:",
//         error
//       );

//       setUser(null);
//     } finally {
//       setLoadingUser(false);
//     }
//   };

//   // ==========================================
//   // LOAD USER
//   // ==========================================

//   useEffect(() => {
//     const timeoutId = window.setTimeout(() => {
//       void loadUser();
//     }, 0);

//     return () => {
//       window.clearTimeout(timeoutId);
//     };
//   }, [location.pathname]);

//   // ==========================================
//   // LOGOUT
//   // ==========================================

//   const handleLogout = async () => {
//     try {
//       await logout();

//       setUser(null);

//       setIsMobileMenuOpen(false);

//       setOpenDropdown(null);

//       navigate("/login");
//     } catch (error) {
//       console.error(
//         "Logout failed:",
//         error
//       );
//     }
//   };

//   // ==========================================
//   // GET DASHBOARD PATH
//   // ==========================================

//   const getDashboardPath = () => {
//     if (!user) {
//       return "/login";
//     }

//     if (user.role === "DOCTOR") {
//       return "/doctor-dashboard";
//     }

//     if (user.role === "ADMIN") {
//       return "/admin-dashboard";
//     }

//     return "/patient/dashboard";
//   };

//   // ==========================================
//   // ACTIVE LINK
//   // ==========================================

//   const isActive = (link: string) => {
//     if (link === "/") {
//       return location.pathname === "/";
//     }

//     return location.pathname.startsWith(link);
//   };

//   // ==========================================
//   // CLOSE MOBILE MENU
//   // ==========================================

//   const closeMobileMenu = () => {
//     setIsMobileMenuOpen(false);
//   };

//   // ==========================================
//   // RETURN
//   // ==========================================

//   return (
//     <header
//       className="
//         sticky
//         top-0
//         z-50
//         w-full
//         border-b
//         border-slate-200/70
//         bg-white/95
//         backdrop-blur-md
//       "
//     >

//       {/* ====================================== */}
//       {/* MAIN NAVBAR */}
//       {/* ====================================== */}

//       <div
//         className="
//           mx-auto
//           flex
//           h-[72px]
//           max-w-7xl
//           items-center
//           justify-between
//           px-4
//           sm:px-6
//           lg:px-8
//         "
//       >

//         {/* ====================================== */}
//         {/* LOGO */}
//         {/* ====================================== */}

//         <Link
//           to="/"
//           className="
//             flex
//             shrink-0
//             items-center
//             gap-2.5
//           "
//         >
//           <img
//             src="/favicon.svg"
//             alt="CureVista"
//             className="
//               h-9
//               w-9
//               object-contain
//             "
//           />

//           <span
//             className="
//               text-xl
//               font-bold
//               tracking-tight
//               text-[#0B2942]
//             "
//           >
//             Cure
//             <span className="text-teal-600">
//               Vista
//             </span>
//           </span>
//         </Link>

//         {/* ====================================== */}
//         {/* DESKTOP NAV */}
//         {/* ====================================== */}

//         <nav
//           className="
//             hidden
//             items-center
//             gap-1
//             lg:flex
//           "
//         >

//           {navItems.map((item, index) => (

//             <div
//               key={item.name}
//               className="relative"
//               onMouseEnter={() => {
//                 if (item.dropdown) {
//                   setOpenDropdown(index);
//                 }
//               }}
//               onMouseLeave={() => {
//                 setOpenDropdown(null);
//               }}
//             >

//               {/* NAV LINK */}

//               <Link
//                 to={item.link}
//                 className={`
//                   relative
//                   flex
//                   items-center
//                   gap-1
//                   rounded-full
//                   px-4
//                   py-2.5
//                   text-[14px]
//                   font-medium
//                   transition-all

//                   ${
//                     isActive(item.link)
//                       ? "bg-teal-50 text-teal-700"
//                       : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
//                   }
//                 `}
//               >

//                 {item.name}

//                 {item.dropdown && (
//                   <IconChevronDown
//                     className={`
//                       h-4
//                       w-4
//                       transition-transform

//                       ${
//                         openDropdown === index
//                           ? "rotate-180"
//                           : ""
//                       }
//                     `}
//                   />
//                 )}

//               </Link>

//               {/* ================================= */}
//               {/* NAV DROPDOWN */}
//               {/* ================================= */}

//               {item.dropdown &&
//                 openDropdown === index && (

//                   <div
//                     className="
//                       absolute
//                       left-0
//                       top-full
//                       z-50
//                       w-full
//                       pt-2
//                     "
//                   >

//                     <div
//                       className="
//                         min-w-[210px]
//                         rounded-2xl
//                         border
//                         border-slate-200
//                         bg-white
//                         p-2
//                         shadow-xl
//                         shadow-slate-900/10
//                       "
//                     >

//                       {item.dropdown.map(
//                         (subItem) => (

//                           <Link
//                             key={subItem.name}
//                             to={subItem.link}
//                             onClick={() =>
//                               setOpenDropdown(null)
//                             }
//                             className="
//                               block
//                               rounded-xl
//                               px-4
//                               py-3
//                               text-sm
//                               text-slate-600
//                               transition
//                               hover:bg-teal-50
//                               hover:text-teal-700
//                             "
//                           >
//                             {subItem.name}
//                           </Link>

//                         )
//                       )}

//                     </div>

//                   </div>

//                 )}

//             </div>

//           ))}

//         </nav>

//         {/* ====================================== */}
//         {/* RIGHT SIDE */}
//         {/* ====================================== */}

//         <div
//           className="
//             hidden
//             items-center
//             gap-3
//             lg:flex
//           "
//         >

//           {/* ================================= */}
//           {/* SEARCH */}
//           {/* ================================= */}

//           <button
//             type="button"
//             aria-label="Search"
//             className="
//               flex
//               h-10
//               w-10
//               items-center
//               justify-center
//               rounded-full
//               text-slate-500
//               transition
//               hover:bg-slate-100
//               hover:text-slate-900
//             "
//           >
//             <IconSearch
//               className="h-[19px] w-[19px]"
//             />
//           </button>

//           {/* ================================= */}
//           {/* LOGGED OUT */}
//           {/* ================================= */}

//           {!loadingUser && !user && (
//             <>
//               <Link
//                 to="/login"
//                 className="
//                   rounded-full
//                   border
//                   border-slate-200
//                   px-5
//                   py-2.5
//                   text-sm
//                   font-semibold
//                   text-slate-800
//                   transition
//                   hover:border-slate-300
//                   hover:bg-slate-50
//                 "
//               >
//                 Login
//               </Link>

//               <Link
//                 to="/signup"
//                 className="
//                   rounded-full
//                   bg-teal-600
//                   px-5
//                   py-2.5
//                   text-sm
//                   font-semibold
//                   text-white
//                   shadow-lg
//                   shadow-teal-600/20
//                   transition
//                   hover:bg-teal-700
//                 "
//               >
//                 Sign Up
//               </Link>
//             </>
//           )}

//           {/* ================================= */}
//           {/* LOGGED IN */}
//           {/* ================================= */}

//           {!loadingUser && user && (

//             <div
//               className="relative"
//               onMouseEnter={() =>
//                 setOpenDropdown(999)
//               }
//               onMouseLeave={() =>
//                 setOpenDropdown(null)
//               }
//             >

//               {/* ================================= */}
//               {/* PROFILE BUTTON */}
//               {/* ================================= */}

//               <button
//                 type="button"
//                 className="
//                   flex
//                   items-center
//                   gap-2.5
//                   rounded-full
//                   px-2
//                   py-1.5
//                   transition
//                   hover:bg-slate-50
//                 "
//               >

//                 {/* PROFILE IMAGE */}

//                 {user.image ? (

//                   <img
//                     src={user.image}
//                     alt={user.name}
//                     className="
//                       h-9
//                       w-9
//                       rounded-full
//                       object-cover
//                       ring-2
//                       ring-teal-100
//                     "
//                   />

//                 ) : (

//                   <div
//                     className="
//                       flex
//                       h-9
//                       w-9
//                       items-center
//                       justify-center
//                       rounded-full
//                       bg-teal-100
//                       text-teal-700
//                     "
//                   >
//                     <IconUser className="h-5 w-5" />
//                   </div>

//                 )}

//                 {/* NAME + ROLE */}

//                 <div
//                   className="
//                     hidden
//                     text-left
//                     xl:block
//                   "
//                 >

//                   <p
//                     className="
//                       max-w-[120px]
//                       truncate
//                       text-sm
//                       font-semibold
//                       text-slate-800
//                     "
//                   >
//                     {user.name}
//                   </p>

//                   <p
//                     className="
//                       text-[11px]
//                       font-medium
//                       uppercase
//                       tracking-wide
//                       text-teal-600
//                     "
//                   >
//                     {user.role}
//                   </p>

//                 </div>

//                 <IconChevronDown
//                   className={`
//                     hidden
//                     h-4
//                     w-4
//                     text-slate-400
//                     transition-transform
//                     xl:block

//                     ${
//                       openDropdown === 999
//                         ? "rotate-180"
//                         : ""
//                     }
//                   `}
//                 />

//               </button>

//               {/* ================================= */}
//               {/* PROFILE DROPDOWN */}
//               {/* ================================= */}

//               {openDropdown === 999 && (

//                 <div
//                   className="
//                     absolute
//                     right-0
//                     top-full
//                     z-50
//                     w-72
//                     pt-2
//                   "
//                 >

//                   <div
//                     className="
//                       overflow-hidden
//                       rounded-2xl
//                       border
//                       border-slate-200
//                       bg-white
//                       shadow-xl
//                       shadow-slate-900/10
//                     "
//                   >

//                     {/* ================================= */}
//                     {/* USER INFORMATION */}
//                     {/* ================================= */}

//                     <div
//                       className="
//                         border-b
//                         border-slate-100
//                         bg-slate-50
//                         px-4
//                         py-4
//                       "
//                     >

//                       <div
//                         className="
//                           flex
//                           items-center
//                           gap-3
//                         "
//                       >

//                         {user.image ? (

//                           <img
//                             src={user.image}
//                             alt={user.name}
//                             className="
//                               h-11
//                               w-11
//                               rounded-full
//                               object-cover
//                               ring-2
//                               ring-teal-100
//                             "
//                           />

//                         ) : (

//                           <div
//                             className="
//                               flex
//                               h-11
//                               w-11
//                               items-center
//                               justify-center
//                               rounded-full
//                               bg-teal-100
//                               text-teal-700
//                             "
//                           >
//                             <IconUser
//                               className="h-5 w-5"
//                             />
//                           </div>

//                         )}

//                         <div className="min-w-0">

//                           <p
//                             className="
//                               truncate
//                               text-sm
//                               font-semibold
//                               text-slate-900
//                             "
//                           >
//                             {user.name}
//                           </p>

//                           <p
//                             className="
//                               truncate
//                               text-xs
//                               text-slate-500
//                             "
//                           >
//                             {user.email}
//                           </p>

//                           <p
//                             className="
//                               mt-1
//                               text-[10px]
//                               font-bold
//                               uppercase
//                               tracking-wider
//                               text-teal-600
//                             "
//                           >
//                             {user.role}
//                           </p>

//                         </div>

//                       </div>

//                     </div>

//                     {/* ================================= */}
//                     {/* DASHBOARD */}
//                     {/* ================================= */}

//                     <Link
//                       to={getDashboardPath()}
//                       onClick={() =>
//                         setOpenDropdown(null)
//                       }
//                       className="
//                         flex
//                         items-center
//                         gap-3
//                         px-4
//                         py-3
//                         text-sm
//                         font-medium
//                         text-slate-700
//                         transition
//                         hover:bg-teal-50
//                         hover:text-teal-700
//                       "
//                     >

//                       <div
//                         className="
//                           flex
//                           h-9
//                           w-9
//                           items-center
//                           justify-center
//                           rounded-xl
//                           bg-teal-50
//                           text-teal-600
//                         "
//                       >
//                         <IconLayoutDashboard
//                           className="h-5 w-5"
//                         />
//                       </div>

//                       <div>

//                         <p className="font-semibold">
//                           Dashboard
//                         </p>

//                         <p className="text-xs text-slate-400">
//                           Open your dashboard
//                         </p>

//                       </div>

//                     </Link>

//                     {/* ================================= */}
//                     {/* MY PROFILE */}
//                     {/* ================================= */}

//                     <Link
//                       to="/profile"
//                       onClick={() =>
//                         setOpenDropdown(null)
//                       }
//                       className="
//                         flex
//                         items-center
//                         gap-3
//                         px-4
//                         py-3
//                         text-sm
//                         font-medium
//                         text-slate-700
//                         transition
//                         hover:bg-teal-50
//                         hover:text-teal-700
//                       "
//                     >

//                       <div
//                         className="
//                           flex
//                           h-9
//                           w-9
//                           items-center
//                           justify-center
//                           rounded-xl
//                           bg-blue-50
//                           text-blue-600
//                         "
//                       >
//                         <IconUser
//                           className="h-5 w-5"
//                         />
//                       </div>

//                       <div>

//                         <p className="font-semibold">
//                           My Profile
//                         </p>

//                         <p className="text-xs text-slate-400">
//                           Manage your profile
//                         </p>

//                       </div>

//                     </Link>

//                     {/* ================================= */}
//                     {/* UPLOAD REPORTS */}
//                     {/* PATIENT ONLY */}
//                     {/* ================================= */}

//                     {user.role === "PATIENT" && (

//                       <Link
//                         to="/upload-reports"
//                         onClick={() =>
//                           setOpenDropdown(null)
//                         }
//                         className="
//                           flex
//                           items-center
//                           gap-3
//                           px-4
//                           py-3
//                           text-sm
//                           font-medium
//                           text-slate-700
//                           transition
//                           hover:bg-teal-50
//                           hover:text-teal-700
//                         "
//                       >

//                         <div
//                           className="
//                             flex
//                             h-9
//                             w-9
//                             items-center
//                             justify-center
//                             rounded-xl
//                             bg-purple-50
//                             text-purple-600
//                           "
//                         >
//                           <IconFileText
//                             className="h-5 w-5"
//                           />
//                         </div>

//                         <div>

//                           <p className="font-semibold">
//                             Upload Reports
//                           </p>

//                           <p className="text-xs text-slate-400">
//                             Upload medical reports
//                           </p>

//                         </div>

//                       </Link>

//                     )}

//                     {/* ================================= */}
//                     {/* DIVIDER */}
//                     {/* ================================= */}

//                     <div
//                       className="
//                         border-t
//                         border-slate-100
//                       "
//                     />

//                     {/* ================================= */}
//                     {/* LOGOUT */}
//                     {/* ================================= */}

//                     <button
//                       type="button"
//                       onClick={handleLogout}
//                       className="
//                         flex
//                         w-full
//                         items-center
//                         gap-3
//                         px-4
//                         py-3
//                         text-left
//                         text-sm
//                         font-medium
//                         text-red-600
//                         transition
//                         hover:bg-red-50
//                       "
//                     >

//                       <div
//                         className="
//                           flex
//                           h-9
//                           w-9
//                           items-center
//                           justify-center
//                           rounded-xl
//                           bg-red-50
//                           text-red-600
//                         "
//                       >
//                         <IconLogout
//                           className="h-5 w-5"
//                         />
//                       </div>

//                       <div>

//                         <p className="font-semibold">
//                           Logout
//                         </p>

//                         <p className="text-xs text-red-400">
//                           Sign out of CureVista
//                         </p>

//                       </div>

//                     </button>

//                   </div>

//                 </div>

//               )}

//             </div>

//           )}

//         </div>

//         {/* ====================================== */}
//         {/* MOBILE MENU BUTTON */}
//         {/* ====================================== */}

//         <button
//           type="button"
//           aria-label="Toggle menu"
//           className="
//             flex
//             h-10
//             w-10
//             items-center
//             justify-center
//             rounded-full
//             text-slate-700
//             transition
//             hover:bg-slate-100
//             lg:hidden
//           "
//           onClick={() =>
//             setIsMobileMenuOpen(
//               !isMobileMenuOpen
//             )
//           }
//         >

//           {isMobileMenuOpen ? (
//             <IconX className="h-6 w-6" />
//           ) : (
//             <IconMenu2 className="h-6 w-6" />
//           )}

//         </button>

//       </div>

//       {/* ====================================== */}
//       {/* MOBILE MENU */}
//       {/* ====================================== */}

//       {isMobileMenuOpen && (

//         <div
//           className="
//             border-t
//             border-slate-200
//             bg-white
//             px-4
//             py-5
//             shadow-lg
//             lg:hidden
//           "
//         >

//           <div className="mx-auto max-w-7xl">

//             {/* ================================= */}
//             {/* NAV ITEMS */}
//             {/* ================================= */}

//             <div className="space-y-1">

//               {navItems.map((item) => (

//                 <div key={item.name}>

//                   <Link
//                     to={item.link}
//                     onClick={closeMobileMenu}
//                     className={`
//                       block
//                       rounded-xl
//                       px-4
//                       py-3
//                       text-sm
//                       font-medium

//                       ${
//                         isActive(item.link)
//                           ? "bg-teal-50 text-teal-700"
//                           : "text-slate-700 hover:bg-slate-50"
//                       }
//                     `}
//                   >
//                     {item.name}
//                   </Link>

//                   {/* MOBILE SPECIALTIES */}

//                   {item.dropdown && (

//                     <div
//                       className="
//                         ml-4
//                         border-l
//                         border-slate-200
//                         pl-3
//                       "
//                     >

//                       {item.dropdown.map(
//                         (subItem) => (

//                           <Link
//                             key={subItem.name}
//                             to={subItem.link}
//                             onClick={closeMobileMenu}
//                             className="
//                               block
//                               rounded-lg
//                               px-3
//                               py-2
//                               text-sm
//                               text-slate-500
//                               hover:bg-teal-50
//                               hover:text-teal-700
//                             "
//                           >
//                             {subItem.name}
//                           </Link>

//                         )
//                       )}

//                     </div>

//                   )}

//                 </div>

//               ))}

//             </div>

//             {/* ================================= */}
//             {/* MOBILE AUTH */}
//             {/* ================================= */}

//             {!loadingUser && !user && (

//               <div
//                 className="
//                   mt-5
//                   grid
//                   grid-cols-2
//                   gap-3
//                   border-t
//                   border-slate-200
//                   pt-5
//                 "
//               >

//                 <Link
//                   to="/login"
//                   onClick={closeMobileMenu}
//                   className="
//                     rounded-xl
//                     border
//                     border-slate-200
//                     px-4
//                     py-3
//                     text-center
//                     text-sm
//                     font-semibold
//                     text-slate-800
//                   "
//                 >
//                   Login
//                 </Link>

//                 <Link
//                   to="/signup"
//                   onClick={closeMobileMenu}
//                   className="
//                     rounded-xl
//                     bg-teal-600
//                     px-4
//                     py-3
//                     text-center
//                     text-sm
//                     font-semibold
//                     text-white
//                   "
//                 >
//                   Sign Up
//                 </Link>

//               </div>

//             )}

//             {/* ================================= */}
//             {/* MOBILE LOGGED IN */}
//             {/* ================================= */}

//             {!loadingUser && user && (

//               <div
//                 className="
//                   mt-5
//                   border-t
//                   border-slate-200
//                   pt-5
//                 "
//               >

//                 {/* USER CARD */}

//                 <div
//                   className="
//                     flex
//                     items-center
//                     gap-3
//                     rounded-xl
//                     bg-slate-50
//                     p-3
//                   "
//                 >

//                   {user.image ? (

//                     <img
//                       src={user.image}
//                       alt={user.name}
//                       className="
//                         h-11
//                         w-11
//                         rounded-full
//                         object-cover
//                       "
//                     />

//                   ) : (

//                     <div
//                       className="
//                         flex
//                         h-11
//                         w-11
//                         items-center
//                         justify-center
//                         rounded-full
//                         bg-teal-100
//                         text-teal-700
//                       "
//                     >
//                       <IconUser className="h-5 w-5" />
//                     </div>

//                   )}

//                   <div className="min-w-0">

//                     <p className="truncate font-semibold text-slate-800">
//                       {user.name}
//                     </p>

//                     <p className="truncate text-xs text-slate-500">
//                       {user.email}
//                     </p>

//                     <p className="mt-1 text-xs font-semibold uppercase text-teal-600">
//                       {user.role}
//                     </p>

//                   </div>

//                 </div>

//                 {/* MOBILE DASHBOARD */}

//                 <Link
//                   to={getDashboardPath()}
//                   onClick={closeMobileMenu}
//                   className="
//                     mt-3
//                     flex
//                     items-center
//                     gap-3
//                     rounded-xl
//                     px-3
//                     py-3
//                     text-sm
//                     font-semibold
//                     text-slate-700
//                     transition
//                     hover:bg-teal-50
//                     hover:text-teal-700
//                   "
//                 >

//                   <IconLayoutDashboard
//                     className="
//                       h-5
//                       w-5
//                       text-teal-600
//                     "
//                   />

//                   Dashboard

//                 </Link>

//                 {/* MOBILE PROFILE */}

//                 <Link
//                   to="/profile"
//                   onClick={closeMobileMenu}
//                   className="
//                     flex
//                     items-center
//                     gap-3
//                     rounded-xl
//                     px-3
//                     py-3
//                     text-sm
//                     font-semibold
//                     text-slate-700
//                     transition
//                     hover:bg-teal-50
//                     hover:text-teal-700
//                   "
//                 >

//                   <IconUser
//                     className="
//                       h-5
//                       w-5
//                       text-blue-600
//                     "
//                   />

//                   My Profile

//                 </Link>

//                 {/* MOBILE UPLOAD REPORTS */}

//                 {user.role === "PATIENT" && (

//                   <Link
//                     to="/upload-reports"
//                     onClick={closeMobileMenu}
//                     className="
//                       flex
//                       items-center
//                       gap-3
//                       rounded-xl
//                       px-3
//                       py-3
//                       text-sm
//                       font-semibold
//                       text-slate-700
//                       transition
//                       hover:bg-teal-50
//                       hover:text-teal-700
//                     "
//                   >

//                     <IconFileText
//                       className="
//                         h-5
//                         w-5
//                         text-purple-600
//                       "
//                     />

//                     Upload Reports

//                   </Link>

//                 )}

//                 {/* MOBILE LOGOUT */}

//                 <button
//                   type="button"
//                   onClick={handleLogout}
//                   className="
//                     mt-2
//                     flex
//                     w-full
//                     items-center
//                     justify-center
//                     gap-2
//                     rounded-xl
//                     border
//                     border-red-100
//                     bg-red-50
//                     px-4
//                     py-3
//                     text-sm
//                     font-semibold
//                     text-red-600
//                     transition
//                     hover:bg-red-100
//                   "
//                 >

//                   <IconLogout className="h-5 w-5" />

//                   Logout

//                 </button>

//               </div>

//             )}

//           </div>

//         </div>

//       )}

//     </header>
//   );
// }
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  IconMenu2,
  IconX,
  IconChevronDown,
  IconSearch,
  IconUser,
  IconLogout,
  IconLayoutDashboard,
  IconFileText,
} from "@tabler/icons-react";
import { getSession, logout } from "../../api/authApi";

// --- Types ---
interface User {
  id: string;
  name: string;
  email: string;
  role: "PATIENT" | "DOCTOR" | "ADMIN";
  image?: string;
}

interface SessionResponse {
  user?: User;
  session?: unknown;
}

interface NavSubItem {
  name: string;
  link: string;
}

interface NavItem {
  name: string;
  link: string;
  dropdown?: NavSubItem[];
}

// --- Navigation Data ---
const navItems: NavItem[] = [
  { name: "Home", link: "/" },
  { name: "Hospitals", link: "/hospitals" },
  { name: "Doctors", link: "/doctors" },
  {
    name: "Specialties",
    link: "/specialties",
    dropdown: [
      { name: "Cardiology", link: "/specialties/cardiology" },
      { name: "Neurology", link: "/specialties/neurology" },
      { name: "Orthopedics", link: "/specialties/orthopedics" },
      { name: "Pediatrics", link: "/specialties/pediatrics" },
    ],
  },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
];

export default function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [loadingUser, setLoadingUser] = useState(true);

  // --- User Session ---
  useEffect(() => {
    const loadUser = async () => {
      try {
        const data = (await getSession()) as SessionResponse;
        setUser(data?.user || null);
      } catch (error) {
        console.error("Failed to get session:", error);
        setUser(null);
      } finally {
        setLoadingUser(false);
      }
    };
    
    loadUser();
  }, [location.pathname]);

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
      setIsMobileMenuOpen(false);
      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  // --- Helpers ---
  const getDashboardPath = () => {
    if (!user) return "/login";
    if (user.role === "DOCTOR") return "/doctor-dashboard";
    if (user.role === "ADMIN") return "/admin-dashboard";
    return "/patient/dashboard";
  };

  const isActive = (link: string) => {
    return link === "/" 
      ? location.pathname === "/" 
      : location.pathname.startsWith(link);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200/70 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <Link to="/" className="flex shrink-0 items-center gap-2.5">
          <img src="/favicon.svg" alt="CureVista" className="h-9 w-9 object-contain" />
          <span className="text-xl font-bold tracking-tight text-[#0B2942]">
            Cure<span className="text-teal-600">Vista</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <div key={item.name} className="group relative">
              <Link
                to={item.link}
                className={`relative flex items-center gap-1 rounded-full px-4 py-2.5 text-[14px] font-medium transition-all ${
                  isActive(item.link)
                    ? "bg-teal-50 text-teal-700"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                {item.name}
                {item.dropdown && (
                  <IconChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
                )}
              </Link>

              {/* Desktop Dropdown */}
              {item.dropdown && (
                <div className="absolute left-0 top-full z-50 hidden w-full pt-2 group-hover:block">
                  <div className="min-w-[210px] rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                    {item.dropdown.map((subItem) => (
                      <Link
                        key={subItem.name}
                        to={subItem.link}
                        className="block rounded-xl px-4 py-3 text-sm text-slate-600 transition hover:bg-teal-50 hover:text-teal-700"
                      >
                        {subItem.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Side Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            aria-label="Search"
            className="flex h-10 w-10 items-center justify-center rounded-full text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
          >
            <IconSearch className="h-[19px] w-[19px]" />
          </button>

          {/* Logged Out State */}
          {!loadingUser && !user && (
            <>
              <Link
                to="/login"
                className="rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="rounded-full bg-teal-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-teal-600/20 transition hover:bg-teal-700"
              >
                Sign Up
              </Link>
            </>
          )}

          {/* Logged In State */}
          {!loadingUser && user && (
            <div className="group relative">
              <button
                type="button"
                className="flex items-center gap-2.5 rounded-full px-2 py-1.5 transition hover:bg-slate-50"
              >
                {user.image ? (
                  <img src={user.image} alt={user.name} className="h-9 w-9 rounded-full object-cover ring-2 ring-teal-100" />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                    <IconUser className="h-5 w-5" />
                  </div>
                )}
                
                <div className="hidden text-left xl:block">
                  <p className="max-w-[120px] truncate text-sm font-semibold text-slate-800">{user.name}</p>
                  <p className="text-[11px] font-medium uppercase tracking-wide text-teal-600">{user.role}</p>
                </div>
                <IconChevronDown className="hidden h-4 w-4 text-slate-400 transition-transform group-hover:rotate-180 xl:block" />
              </button>

              {/* Profile Dropdown */}
              <div className="absolute right-0 top-full z-50 hidden w-72 pt-2 group-hover:block">
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-slate-900/10">
                  <div className="border-b border-slate-100 bg-slate-50 px-4 py-4">
                    <div className="flex items-center gap-3">
                      {user.image ? (
                        <img src={user.image} alt={user.name} className="h-11 w-11 rounded-full object-cover ring-2 ring-teal-100" />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                          <IconUser className="h-5 w-5" />
                        </div>
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-900">{user.name}</p>
                        <p className="truncate text-xs text-slate-500">{user.email}</p>
                        <p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-teal-600">{user.role}</p>
                      </div>
                    </div>
                  </div>

                  <Link to={getDashboardPath()} className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-teal-50 hover:text-teal-700">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
                      <IconLayoutDashboard className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold">Dashboard</p>
                      <p className="text-xs text-slate-400">Open your dashboard</p>
                    </div>
                  </Link>

                  <Link to="/profile" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-blue-50 hover:text-blue-700">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                      <IconUser className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold">My Profile</p>
                      <p className="text-xs text-slate-400">Manage your profile</p>
                    </div>
                  </Link>

                  {user.role === "PATIENT" && (
                    <Link to="/upload-reports" className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-purple-50 hover:text-purple-700">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-purple-50 text-purple-600">
                        <IconFileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="font-semibold">Upload Reports</p>
                        <p className="text-xs text-slate-400">Upload medical reports</p>
                      </div>
                    </Link>
                  )}

                  <div className="border-t border-slate-100" />

                  <button onClick={handleLogout} type="button" className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm font-medium text-red-600 transition hover:bg-red-50">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-red-50 text-red-600">
                      <IconLogout className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-semibold">Logout</p>
                      <p className="text-xs text-red-400">Sign out of CureVista</p>
                    </div>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          aria-label="Toggle menu"
          className="flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition hover:bg-slate-100 lg:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <IconX className="h-6 w-6" /> : <IconMenu2 className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-5 shadow-lg lg:hidden">
          <div className="mx-auto max-w-7xl">
            <div className="space-y-1">
              {navItems.map((item) => (
                <div key={item.name}>
                  <Link
                    to={item.link}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`block rounded-xl px-4 py-3 text-sm font-medium ${
                      isActive(item.link) ? "bg-teal-50 text-teal-700" : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.name}
                  </Link>
                  {item.dropdown && (
                    <div className="ml-4 border-l border-slate-200 pl-3">
                      {item.dropdown.map((subItem) => (
                        <Link
                          key={subItem.name}
                          to={subItem.link}
                          onClick={() => setIsMobileMenuOpen(false)}
                          className="block rounded-lg px-3 py-2 text-sm text-slate-500 hover:bg-teal-50 hover:text-teal-700"
                        >
                          {subItem.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* Mobile Auth Actions */}
            {!loadingUser && !user && (
              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-200 pt-5">
                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl border border-slate-200 px-4 py-3 text-center text-sm font-semibold text-slate-800">
                  Login
                </Link>
                <Link to="/signup" onClick={() => setIsMobileMenuOpen(false)} className="rounded-xl bg-teal-600 px-4 py-3 text-center text-sm font-semibold text-white">
                  Sign Up
                </Link>
              </div>
            )}

            {/* Mobile Logged In Actions */}
            {!loadingUser && user && (
              <div className="mt-5 border-t border-slate-200 pt-5">
                <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                  {user.image ? (
                    <img src={user.image} alt={user.name} className="h-11 w-11 rounded-full object-cover" />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-full bg-teal-100 text-teal-700">
                      <IconUser className="h-5 w-5" />
                    </div>
                  )}
                  <div className="min-w-0">
                    <p className="truncate font-semibold text-slate-800">{user.name}</p>
                    <p className="truncate text-xs text-slate-500">{user.email}</p>
                    <p className="mt-1 text-xs font-semibold uppercase text-teal-600">{user.role}</p>
                  </div>
                </div>

                <Link to={getDashboardPath()} onClick={() => setIsMobileMenuOpen(false)} className="mt-3 flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-teal-50 hover:text-teal-700">
                  <IconLayoutDashboard className="h-5 w-5 text-teal-600" />
                  Dashboard
                </Link>
                <Link to="/profile" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-teal-50 hover:text-teal-700">
                  <IconUser className="h-5 w-5 text-blue-600" />
                  My Profile
                </Link>
                {user.role === "PATIENT" && (
                  <Link to="/upload-reports" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-slate-700 transition hover:bg-teal-50 hover:text-teal-700">
                    <IconFileText className="h-5 w-5 text-purple-600" />
                    Upload Reports
                  </Link>
                )}
                
                <button onClick={handleLogout} type="button" className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl border border-red-100 bg-red-50 px-4 py-3 text-sm font-semibold text-red-600 transition hover:bg-red-100">
                  <IconLogout className="h-5 w-5" />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}