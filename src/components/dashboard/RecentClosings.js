import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import classes from "../../../src/assets/css/custom.module.css";
import Skeleton from "react-loading-skeleton";

function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}

const rows = [
  createData(
    "123 Mainstreetlong Road",
    10 / 21 / 22,
    "$32,018.14",
    <Button variant="contained " className={classes.statusButton}>
      {" "}
      Proccessing
    </Button>
  ),
  createData(
    "123 Mainstreetlong Road",
    10 / 21 / 22,
    "$32,018.14",
    <Button variant="contained" className={classes.statusButton}>
      Proccessing
    </Button>
  ),
  createData(
    "123 Mainstreetlong Road",
    10 / 21 / 22,
    "$32,018.14",
    <Button variant="contained" className={classes.statusButton}>
      Proccessing
    </Button>
  ),
  createData(
    "123 Mainstreetlong Road",
    10 / 21 / 22,
    "$32,018.14",
    <Button variant="contained" className={classes.statusButton}>
      Proccessing
    </Button>
  ),
  createData(
    "123 Mainstreetlong Road",
    10 / 21 / 22,
    "$32,018.14",
    <Button variant="contained" className={classes.statusButton}>
      Proccessing
    </Button>
  ),
];

export default function RecentClosings() {
  const [userData, setUserData] = React.useState(false);

  React.useEffect(() => {
    setTimeout(() => setUserData(true), 2000);
  }, []);
  return (
    <TableContainer component={Paper} className={classes.recentClosingOut}>
      <Table sx={{ minWidth: 650 }} aria-label="simple table">
        {userData ? (
          <>
            <TableHead>
              <TableRow>
                <TableCell>Address</TableCell>
                <TableCell align="left">Closing Date &nbsp;</TableCell>
                <TableCell align="left">Ammount&nbsp;</TableCell>
                <TableCell align="left">Status&nbsp;</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {rows.map((row) => (
                <TableRow
                  key={row.name}
                  sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
                >
                  <TableCell component="th" scope="row">
                    {row.name}
                  </TableCell>
                  <TableCell align="left">{row.calories}</TableCell>
                  <TableCell align="left">{row.fat}</TableCell>
                  <TableCell align="left">{row.carbs}</TableCell>
                  <TableCell align="left">{row.protein}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </>
        ) : (
          <Skeleton count={6} style={{ height: "55px", marginTop: "0.2rem" }} />
        )}
      </Table>
    </TableContainer>
  );
}
