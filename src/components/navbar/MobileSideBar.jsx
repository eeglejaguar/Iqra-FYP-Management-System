"use client";

import { Drawer, IconButton } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import { Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { useRouter } from "next/navigation";
import logoImg from '../../../public/BAHL.png';
const logo = logoImg.src;
import sideNavbarImgImg from "../../assets/ubl-bg.png";
const sideNavbarImg = sideNavbarImgImg.src;

const MobileSidebar = ({ open, onClose, role, menuConfig }) => {
  const router = useRouter();
  const navigate = (to, opts) => (opts?.replace ? router.replace(to) : router.push(to));

  return (
    <Drawer
      anchor="left"
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          width: 260,
          backgroundImage: `
                linear-gradient(
                  to bottom,
                  rgba(1, 52, 100, 1),
                  rgba(0, 118, 191, 0.43)
                ),
                url(${sideNavbarImg})
              `,

          backgroundRepeat: "no-repeat",
          backgroundSize: "cover",
          backgroundPosition: "center",
          boxSizing: "border-box"
        },
      }}
    >
      <div style={{ textAlign: 'center', padding: '1rem' }}>
        <img src={logo} alt="Logo" width={120} />
      </div>

      <Menu style={{ color: 'white', fontSize: 'large' }}>
        {menuConfig
          // .filter(menu => menu.roles.includes(role))
          .map((menu, index) =>
            menu.children ? (
              <SubMenu key={index} label={menu.label} icon={menu.icon}>
                {menu.children.map((child, i) => (
                  <MenuItem
                    key={i}
                    onClick={() => {
                      navigate(child.path);
                      onClose();
                    }}
                  >
                    {child.label}
                  </MenuItem>
                ))}
              </SubMenu>
            ) : (
              <MenuItem
                key={index}
                icon={menu.icon}
                onClick={() => {
                  navigate(menu.path);
                  onClose();
                }}
              >
                {menu.label}
              </MenuItem>
            )
          )}
      </Menu>
    </Drawer>
  );
};

export default MobileSidebar;
