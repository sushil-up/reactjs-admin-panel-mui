import React, { useState } from "react";
import AppBar from "@material-ui/core/AppBar";
import Toolbar from "@material-ui/core/Toolbar";
import Typography from "@material-ui/core/Typography";
import MenuIcon from "@material-ui/icons/Menu";
import IconButton from "@material-ui/core/IconButton";
import Brightness4Icon from "@material-ui/icons/Brightness4";
import Brightness7Icon from "@material-ui/icons/Brightness7";
import AccountCircleIcon from "@material-ui/icons/AccountCircle";
import TextField from "@mui/material/TextField";
import Stack from "@mui/material/Stack";
import Autocomplete from "@mui/material/Autocomplete";
import Badge from "@material-ui/core/Badge";
import NotificationsIcon from "@material-ui/icons/Notifications";
import { makeStyles } from "@material-ui/core/styles";
import classes from "../../assets/css/custom.module.css";
import ChatRoundedIcon from "@mui/icons-material/ChatRounded";
import PhoneIphoneRoundedIcon from "@mui/icons-material/PhoneIphoneRounded";
import userImg from "../../assets/images/user-avtar.png";
import { useSelector } from "react-redux";
import { ClickAwayListener, Tooltip } from "@mui/material";
import { Box } from "@mui/system";
import Button from "@mui/joy/Button";
import RouteConstant from "../../constants/RouteConstants";
import { useNavigate } from "react-router-dom";

const useStyles = makeStyles((theme) => ({
  appbar: {
    backgroundColor: theme.palette.background.default,
    color: theme.palette.text.primary,
    [theme.breakpoints.up("sm")]: {
      zIndex: theme.zIndex.drawer + 1,
    },
  },
  // rightIcons: {
  //   marginLeft: theme.spacing(0.5),
  // },
  // spacer: {
  //   flexGrow: 1,
  // },
}));

const top100Films = [
  { title: "The Shawshank Redemption", year: 1994 },
  { title: "The Godfather", year: 1972 },
  { title: "The Godfather: Part II", year: 1974 },
  { title: "The Dark Knight", year: 2008 },
  { title: "12 Angry Men", year: 1957 },
  { title: "Schindler's List", year: 1993 },
  { title: "Pulp Fiction", year: 1994 },
];

const Headers = () => {
  // const classes = useStyles();
  const [isTooltipOpen, setIsTooltipOpen] = useState(false);
  const { userData } = useSelector((state) => state.userReducer);
  const navigate = useNavigate();

  const handelLogout = () => {
    localStorage.clear();
    navigate(RouteConstant.ROUTE_LOGIN);
  };
  return (
    <AppBar position="fixed" className={classes.appbar}>
      <Toolbar>
        <Stack spacing={2} sx={{ width: 300 }} className={classes.searchInput}>
          <Autocomplete
            id="free-solo-demo"
            freeSolo
            options={top100Films.map((option) => option.title)}
            renderInput={(params) => (
              <TextField {...params} label="Power Search" />
            )}
          />
        </Stack>
        <div className={classes.topRightContent}>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            className={classes.rightIcons}
          >
            <ChatRoundedIcon />
          </IconButton>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            className={classes.rightIcons}
          >
            <Badge badgeContent={4} color="secondary">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            className={classes.rightIcons}
          >
            <PhoneIphoneRoundedIcon />
          </IconButton>
          <ClickAwayListener onClickAway={() => setIsTooltipOpen(false)}>
            <Tooltip
              onClose={() => setIsTooltipOpen(false)}
              open={isTooltipOpen}
              disableFocusListener
              disableHoverListener
              disableTouchListener
              placement="bottom-end"
              title={
                <Box>
                  <Button
                    onClick={() => handelLogout()}
                    color="warning"
                    variant="contained"
                    sx={{
                      mt: 1,
                      background: "red",
                      background: "#ff0000a6",
                      padding: "9px 19px",
                      color: "white",

                      "&:hover": { background: "grey", color: "white" },
                    }}
                  >
                    LogOut
                  </Button>
                </Box>
              }
              componentsProps={{
                tooltip: {
                  sx: {
                    color: "black",
                    backgroundColor: "white",
                    fontSize: "2em",
                    boxShadow: "-1px 1px 7px 1px #0000007a",
                  },
                },
              }}
            >
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="start"
                className={classes.rightIconspad0}
                onClick={() => setIsTooltipOpen(true)}
              >
                <ul className={classes.currentUser}>
                  <li>
                    {userData.full_name}
                    <br /> Agent
                  </li>
                  <li>
                    <img src={userImg} />
                  </li>
                </ul>
              </IconButton>
            </Tooltip>
          </ClickAwayListener>
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Headers;
