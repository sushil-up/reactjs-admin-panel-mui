import React from "react";
import Drawer from "@material-ui/core/Drawer";

import { makeStyles } from "@material-ui/core/styles";
import List from "@material-ui/core/List";
import ListItem from "@material-ui/core/ListItem";
import ListItemIcon from "@material-ui/core/ListItemIcon";
import ListItemText from "@material-ui/core/ListItemText";
import HomeIcon from "@mui/icons-material/Home";
import HandymanIcon from "@mui/icons-material/Handyman";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import ArticleIcon from "@mui/icons-material/Article";
import AdminPanelSettingsIcon from "@mui/icons-material/AdminPanelSettings";
import CardTravelRoundedIcon from "@mui/icons-material/CardTravelRounded";
import ConnectWithoutContactRoundedIcon from "@mui/icons-material/ConnectWithoutContactRounded";
import HelpRoundedIcon from "@mui/icons-material/HelpRounded";
import classess from "../../assets/css/custom.module.css";
import mainLogo from "../../assets//images/main-logo.png";
const drawerWidth = 240;

const useStyles = makeStyles((theme) => ({
  drawer: {
    width: drawerWidth,
    flexShrink: 0,
  },
  drawerPaper: {
    width: drawerWidth,
  },
  drawerHeader: {
    display: "flex",
    alignItems: "center",
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
    justifyContent: "flex-end",
  },
}));

const SideBar = () => {
  const classes = useStyles();

  return (
    <Drawer
      className={classes.drawer}
      variant="persistent"
      anchor="left"
      open={true}
      classes={{
        paper: classes.drawerPaper,
      }}
    >
      {/* <div className={classes.drawerHeader}>
        <IconButton onClick={handleDrawerClose}>
          <ChevronLeftIcon />
        </IconButton>
      </div> */}<br />
      <img src={mainLogo} alt="Main Logo" className={classess.mainLogo} />
      <div className={classess.sidbarMenu}>
        <List>
          <ListItem button>
            <ListItemIcon>
              <HomeIcon />
            </ListItemIcon>
            <ListItemText primary="MAIN" />
          </ListItem>
          <ListItem button>
            <ListItemIcon>
              <HandymanIcon />
            </ListItemIcon>
            <ListItemText primary="TOOLS" />
          </ListItem>

          <ListItem button>
            <ListItemIcon>
              <PeopleAltIcon />
            </ListItemIcon>
            <ListItemText primary="LEADS" />
          </ListItem>
          <ListItem button>
            <ListItemIcon>
              <ArticleIcon />
            </ListItemIcon>
            <ListItemText primary="DOCS" />
          </ListItem>
          <ListItem button>
            <ListItemIcon>
              <AdminPanelSettingsIcon />
            </ListItemIcon>
            <ListItemText primary="ADMIN" />
          </ListItem>
        </List>
        <List>
          <ListItem button>
            <ListItemIcon>
              <CardTravelRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="TRANSACTIONS" />
          </ListItem>
          <ListItem button>
            <ListItemIcon>
              <ConnectWithoutContactRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="COMMS" />
          </ListItem>

          <ListItem button>
            <ListItemIcon>
              <HelpRoundedIcon />
            </ListItemIcon>
            <ListItemText primary="kNOWLEDGEBASE" />
          </ListItem>
        </List>
      </div>
    </Drawer>
  );
};

export default SideBar;
