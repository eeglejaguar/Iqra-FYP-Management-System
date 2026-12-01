"use client";

import { useState, useContext, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import "./navbar.css";
import { FaChevronRight } from "react-icons/fa";
import logoImg from "../../assets/IU WHITE.png";
const logo = logoImg.src;
import bgImg from "../../assets/iu_bg.jpg";
const bg = bgImg.src;
import { ToggleSidebarContext } from "../../globals/context/toggleSidebar";
import { getAuthUser } from "../../utils/auth";
import { iconMapper } from "../../globals/config/iconMapper";
import baseURL from "../../globals/config/url.var";
import { menuConfig as staticMenuConfig } from "../../globals/config/menuConfig";

const Sidebar = () => {
  const [menuConfig, setMenuConfig] = useState([]);
  const [openMenu, setOpenMenu] = useState(null);

  const { collapseSidebar } = useContext(ToggleSidebarContext);
  const pathname = usePathname();
  const location = { pathname };
  const router = useRouter();
  const navigate = (to) => router.push(to);

  const user = getAuthUser();

  // 🔥 FETCH MENUS FROM API
  // const fetchMenus = async () => {
  //   try {
  //     if (!user?.role) return;

  //     const encodedRole = encodeURIComponent(user.role);

  //     const res = await fetch(
  //       `http://10.0.115.75:3003/role-assign/roleName/${encodedRole}`,
  //     );

  //     const data = await res.json();

  //     if (data.code === 200 && data.object) {
  //       const formattedMenus = data.object.map((m) => ({
  //         label: m.title,
  //         path: m.path,
  //         icon: iconMapper[m.icon] || null,
  //         children: m.children
  //           ? m.children.map((child) => ({
  //               label: child.title,
  //               path: child.path,
  //               icon: iconMapper[child.icon] || null,
  //             }))
  //           : [],
  //       }));
  //       setMenuConfig(formattedMenus);
  //     }
  //   } catch (err) {
  //     console.log("Menu fetch error", err);
  //   }
  // };

  // useEffect(() => {
  //   const currentUser = getAuthUser();

  //   if (!currentUser) {
  //     navigate("/login");
  //     return;
  //   }

  //   const role = currentUser.role?.toLowerCase();

  //   // const staticRoles = ["supplier", "buyer"];

  //   const staticRoles = ["supplier", "buyer", "supplier & buyer"];

  //   if (staticRoles.some((r) => role.includes(r))) {
  //     const filtered = staticMenuConfig
  //       .filter((item) =>
  //         item.roles?.some((r) => role.includes(r.toLowerCase())),
  //       )
  //       .map((item) => ({
  //         ...item,
  //         children: item.children
  //           ? item.children.filter((c) =>
  //               c.roles?.some((r) => role.includes(r.toLowerCase())),
  //             )
  //           : [],
  //       }));

  //     setMenuConfig(filtered);
  //   } else {
  //     fetchMenus();
  //   }
  // }, []); // 🔥 EMPTY DEPENDENCY
  useEffect(() => {
  const currentUser = getAuthUser();

  if (!currentUser) {
    navigate("/login");
    return;
  }

  const role = currentUser.role?.toLowerCase();
  const staticRoles = ["admin", "supervisor", "student"]; // Update roles as needed

  if (staticRoles.includes(role)) {
    const filtered = staticMenuConfig
      .filter((item) =>
        item.roles?.some((r) => role.includes(r.toLowerCase()))
      )
      .map((item) => ({
        ...item,
        children: item.children
          ? item.children.filter((c) =>
              c.roles?.some((r) => role.includes(r.toLowerCase()))
            )
          : [],
      }));

    setMenuConfig(filtered);
  }
}, []);

  const toggleMenu = (label) => {
    if (collapseSidebar) return;
    setOpenMenu(openMenu === label ? null : label);
  };

  return (
    <aside
      className={`sidebar ${collapseSidebar ? "collapsed" : ""}`}
      style={{ backgroundImage: `url(${bg})` }}
    >
      {/* LOGO */}
      <div className="sidebar-logo">
        <img src={logo} alt="Logo" />
      </div>

      {/* MENU */}
      <ul className="sidebar-menu">
        {menuConfig.map((item, index) => {
          const Icon = item.icon;

          // {
          //   Icon && <Icon className="menu-icon" size="1.2rem" />;
          // }
          const hasChildren = item.children?.length > 0;

          const isChildActive = hasChildren
            ? item.children.some((c) => location.pathname === c.path)
            : false;

          const isOpen =
            !collapseSidebar && (openMenu === item.label || isChildActive);

          return (
            <li key={index}>
              {/* MAIN ITEM */}
              {hasChildren ? (
                <div
                  className={`menu-item ${isOpen ? "open" : ""}`}
                  onClick={() => toggleMenu(item.label)}
                >
                  <div className="menu-left">
                    {Icon && <Icon className="menu-icon" size="1.2rem" />}
                    {!collapseSidebar && <span>{item.label}</span>}
                  </div>

                  {!collapseSidebar && (
                    <FaChevronRight
                      className={`menu-arrow ${isOpen ? "rotate" : ""}`}
                    />
                  )}
                </div>
              ) : (
                <Link
                  href={item.path}
                  className={pathname === item.path ? "menu-item active" : "menu-item"}
                >
                  <div className="menu-left">
                    {Icon && <Icon className="menu-icon" />}
                    {!collapseSidebar && <span>{item.label}</span>}
                  </div>
                </Link>
              )}

              {/* SUB MENU */}
              {hasChildren && isOpen && (
                <ul className="submenu">
                  {item.children.map((child, idx) => (
                    <li key={idx}>
                      <Link
                        href={child.path}
                        className={pathname === child.path ? "submenu-item active" : "submenu-item"}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
};

export default Sidebar;

// import { useState, useContext } from "react";
// import { NavLink, useLocation } from "react-router-dom";
// import { menuConfig } from "../../globals/config/menuConfig";
// import "./navbar.css";
// import { FaChevronRight } from "react-icons/fa";
// import logo from "../../assets/Metro White.png";
// import bg from "../../assets/BG.png";
// import { ToggleSidebarContext } from "../../globals/context/toggleSidebar";
// import { getAuthUser } from "../../utils/auth";

// const Sidebar = () => {
//   const closeSubmenu = () => {
//     setOpenMenu(null);
//   };
//   const [openMenu, setOpenMenu] = useState(null);
//   const { collapseSidebar } = useContext(ToggleSidebarContext);
//   const location = useLocation();

//   const user = getAuthUser();

//   const toggleMenu = (label) => {
//     if (collapseSidebar) return;
//     setOpenMenu(openMenu === label ? null : label);
//   };

//   return (
//     <aside
//       className={`sidebar ${collapseSidebar ? "collapsed" : ""}`}
//       style={{ backgroundImage: `url(${bg})` }}
//     >
//       {/* LOGO */}
//       <div className="sidebar-logo">
//         <img src={logo} alt="Logo" />
//       </div>

//       {/* MENU */}
//       <ul className="sidebar-menu">
//         {menuConfig
//           .filter((item) => item.roles.includes(user?.role))
//           .map((item, index) => {
//             const Icon = item.icon;
//             const hasChildren = item.children?.length > 0;

//             // auto-open if route matches submenu
//             const isChildActive = hasChildren
//               ? item.children.some((c) => location.pathname === c.path)
//               : false;

//             const isOpen =
//               !collapseSidebar && (openMenu === item.label || isChildActive);

//             return (
//               <li key={index}>
//                 {/* MAIN ITEM */}
//                 {hasChildren ? (
//                   <div
//                     className={`menu-item ${isOpen ? "open" : ""}`}
//                     onClick={() => toggleMenu(item.label)}
//                   >
//                     <div className="menu-left">
//                       <Icon className="menu-icon" />
//                       {!collapseSidebar && <span>{item.label}</span>}
//                     </div>

//                     {!collapseSidebar && (
//                       <FaChevronRight
//                         className={`menu-arrow ${isOpen ? "rotate" : ""}`}
//                       />
//                     )}
//                   </div>
//                 ) : (
//                   <NavLink
//                     to={item.path}
//                     onClick={closeSubmenu}
//                     className={({ isActive }) =>
//                       isActive ? "menu-item active" : "menu-item"
//                     }
//                   >
//                     <div className="menu-left">
//                       <Icon className="menu-icon" />
//                       {!collapseSidebar && <span>{item.label}</span>}
//                     </div>
//                   </NavLink>
//                 )}

//                 {/* SUB MENU */}
//                 {hasChildren && isOpen && (
//                   <ul className="submenu">
//                     {item.children
//                       .filter((child) => child.roles.includes(user?.role))
//                       .map((child, idx) => (
//                         <li key={idx}>
//                           <NavLink
//                             to={child.path}
//                             className={({ isActive }) =>
//                               isActive ? "submenu-item active" : "submenu-item"
//                             }
//                           >
//                             {child.label}
//                           </NavLink>
//                         </li>
//                       ))}
//                   </ul>
//                 )}
//               </li>
//             );
//           })}
//       </ul>
//     </aside>
//   );
// };

// export default Sidebar;
