// import ClientsList from "./ClientsListPage";
// import "../Css/AdminPanel.css"
// import { useState } from "react";
// import GroupIcon from '@mui/icons-material/Group';
// import SportsEsportsIcon from '@mui/icons-material/SportsEsports';
// import List from '@mui/material/List';
// import ListItemButton from '@mui/material/ListItemButton';
// import ListItemText from '@mui/material/ListItemText';
// import Collapse from '@mui/material/Collapse';
// import ExpandLess from '@mui/icons-material/ExpandLess';
// import ExpandMore from '@mui/icons-material/ExpandMore';
// import SettingsIcon from '@mui/icons-material/Settings';
// import ShoppingBasketIcon from '@mui/icons-material/ShoppingBasket';
// import GroupAddIcon from '@mui/icons-material/GroupAdd';
// import EmployeesList from "./EmployessList";
// import GameDetail from "./GameDetail";
// import StoresList from "./StoreListPage";
// import { useNavigate } from "react-router-dom";

// export default function AdminPanel() {
//     const navigate = useNavigate();
//     const [open, setOpen] = useState(true);

//     // selected = 'client' | 'employee' | 'store' | null
//     const [selected, setSelected] = useState(null);

//     const handleToggleCollapse = () => {
//         setOpen(prev => !prev);
//     };

//     // Универсальная функция выбора/переключения
//     const handleSelect = (key: any) => {
//         setSelected(prev => (prev === key ? null : key));
//     };

//     return (
//         <div className="admin-panelshow">
//             <div className="admin-panel">
//                 <aside className="aside-main">
//                     <div className="left-row">
//                         <h3 style={{marginLeft:-12, marginTop: -2}}>EuroMaster Game</h3>        
//                     </div>
//                     <div className="aside-inner-row">
//                         <h3 onClick={() => handleSelect("client")}><GroupIcon className="aside-ikon" />Клиенты</h3>
//                         <h3 onClick={() => handleSelect("game")}><SportsEsportsIcon className="aside-ikon2" />Игры</h3>
//                         <List>
//                             <ListItemButton onClick={handleToggleCollapse} style={{ marginTop: "-15px", color: "white" }}>
//                                 <SettingsIcon className="aside-ikon3" />
//                                 <ListItemText primary="Настройка" className="aside-word" />
//                                 {open ? <ExpandLess /> : <ExpandMore />}
//                             </ListItemButton>
//                             <Collapse in={open} timeout="auto" unmountOnExit>
//                                 <List component="div" disablePadding>
//                                     <ListItemButton sx={{ pl: 4 }} style={{ display: "flex", flexDirection: "column", marginLeft: "70px" }}>
//                                         <div style={{ display: "flex", flexDirection: "row" }}>
//                                             <ShoppingBasketIcon className="aside-ikon4" />
//                                             <ListItemText primary="Магазины" className="aside-word2"
//                                                 onClick={() => handleSelect("store")} />
//                                         </div>
//                                         <div style={{ display: "flex", flexDirection: "row" }}>
//                                             <GroupAddIcon className="aside-ikon5" />
//                                             <ListItemText primary="Сотрудники" className="aside-word2"
//                                                 onClick={() => handleSelect("employee")} />
//                                         </div>
//                                     </ListItemButton>
//                                 </List>
//                             </Collapse>
//                         </List>
//                     </div>
//                 </aside>
//                 <div className="inform-row">
//                     <header className="header-inform">
//                         <div className="header-menu">
//                             <div className="button-row">
//                                 <button className="superadmin" type="submit"></button>
//                                 <button className="header-btn" onClick={() => navigate('/')}>Logout</button>
//                             </div>
//                         </div>
//                         <main className="main-inform">
//                             {selected === "client" && (
//                                 <div>
//                                     <ClientsList />
//                                 </div>
//                             )}

//                             {selected === "employee" && (
//                                 <div>
//                                     <EmployeesList />
//                                 </div>
//                             )}

//                             {selected === "store" && (
//                                 <div>
//                                     <StoresList />
//                                 </div>
//                             )}

//                             {selected === "game" && (
//                                 <div>
//                                     <GameDetail  />
//                                 </div>
//                             )}
//                         </main>
//                     </header>
//                 </div>
//             </div>
//         </div>

//     );
// }

export function AdminPanel(){
    return (
        <div>
            <h1>kdjhj</h1>
        </div>
    )
}