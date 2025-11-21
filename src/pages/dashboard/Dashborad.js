import { Card, CardContent, Container } from "@material-ui/core";
import React, { useEffect, useState } from "react";
// import { styled } from "@mui/material/styles";
import Paper from "@mui/material/Paper";
import Grid from "@mui/material/Grid";
import classes from "../../assets/css/custom.module.css";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import Timeline from "@mui/lab/Timeline";
import TimelineItem from "@mui/lab/TimelineItem";
import TimelineSeparator from "@mui/lab/TimelineSeparator";
import TimelineConnector from "@mui/lab/TimelineConnector";
import TimelineContent from "@mui/lab/TimelineContent";
import TimelineDot from "@mui/lab/TimelineDot";
import TimelineOppositeContent from "@mui/lab/TimelineOppositeContent";

import WbSunnySharpIcon from "@mui/icons-material/WbSunnySharp";

/* activity*/
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import PersonIcon from "@mui/icons-material/Person";

/* recent closing*/
import Layout from "../../components/layout/Layout";
import RecentClosings from "../../components/dashboard/RecentClosings";
import Skeleton from "react-loading-skeleton";

import { useSelector } from "react-redux";


function createData(name, calories, fat, carbs, protein) {
  return { name, calories, fat, carbs, protein };
}
const rows = [
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
  createData(
    "Johansmithname Really longname",
    <PersonIcon />,
    "123 Main streetname Long Rosewell, GA 30081",
    "1 min ago"
  ),
];

// const Item = styled(Paper)(({ theme }) => ({
//   backgroundColor: theme.palette.mode === "dark" ? "#1A2027" : "#fff",
//   ...theme.typography.body2,
//   padding: theme.spacing(1),
//   textAlign: "center",
//   color: theme.palette.text.secondary,
// }));

const Dashboard = () => {
  const [userData, setUserData] = useState(false);

  const { userData : ud } = useSelector((state) => state.userReducer);

  useEffect(() => {
   setTimeout(() => setUserData(true), 2000);
  }, []);

  return (
    <Layout>
      <Container className={classes.mainContent}>
        <Grid container spacing={2}>
          <Grid item xs={8} className={classes.DashLeftContent}>
            <Card className={classes.dashCardOut}>
              <CardContent>
                {userData ? (
                  <Grid
                    container
                    spacing={2}
                    className={classes.DashLeftContent}
                  >
                    <Grid item xs={7}>
                      <h2>Good Morning {ud.full_name} !</h2>
                    </Grid>
                    <Grid item xs={5}>
                      <div className={classes.welcomeUserWidget}>
                        <ul>
                          <li>Partly Cloudly, Rain Possible</li>
                          <li>H:70 L:53</li>
                          <li>USA</li>
                        </ul>
                        <WbSunnySharpIcon
                          className={classes.sunIcon}
                          sx={{ fontSize: 45 }}
                        />
                      </div>
                    </Grid>
                    <Grid item xs={12} className={classes.pdt0}>
                      <p>
                        There are <strong>6 new</strong> properties in your{" "}
                        <strong>Alpharetta</strong>
                        saved search. <br /> There is <strong>
                          1 new
                        </strong>{" "}
                        completed task awaiting your approval.
                      </p>
                    </Grid>
                  </Grid>
                ) : (
                  <Skeleton style={{ height: "204px" }} />
                )}
              </CardContent>
            </Card>

            <Card className={classes.dashCardOut}>
              <CardContent>
                <Grid container spacing={2} className={classes.DashLeftContent}>
                  <Grid item xs={7}>
                    <h2>Activity</h2>
                  </Grid>
                </Grid>
                <TableContainer
                  component={Paper}
                  className={classes.activityOut}
                >
                  <Table sx={{ minWidth: 650 }} aria-label="simple table">
                    <TableHead></TableHead>
                    <TableBody>
                      {userData ? (
                        rows.map((row) => (
                          <TableRow
                            key={row.name}
                            sx={{
                              "&:last-child td, &:last-child th": { border: 0 },
                            }}
                          >
                            <TableCell component="th" scope="row">
                              {row.name}
                            </TableCell>
                            <TableCell align="right">{row.calories}</TableCell>
                            <TableCell align="right">{row.fat}</TableCell>
                            <TableCell align="right">{row.carbs}</TableCell>
                          </TableRow>
                        ))
                      ) : (
                        <Skeleton
                          count={8}
                          style={{ height: "55px", marginTop: "0.2rem" }}
                        />
                      )}
                    </TableBody>
                  </Table>
                </TableContainer>
              </CardContent>
            </Card>

            <Card className={classes.dashCardOut}>
              <CardContent>
                <Grid container spacing={2} className={classes.DashLeftContent}>
                  <Grid item xs={7}>
                    <h2>Recent Closings</h2>
                  </Grid>
                  <Grid item xs={12}>
                    <RecentClosings />
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={4} className={classes.dashSidebar}>
            <div className={classes.cardContent}>
              <div className={classes.cardInner}>
                <h2>Alerts</h2>
                {userData ? (
                  <>
                    <Stack
                      sx={{ width: "100%" }}
                      spacing={3}
                      className={classes.alertOuter}
                    >
                      <Alert severity="error" className={classes.alertInner}>
                        <h4>FMLS - MATRIX IS DOWN</h4>
                        Its not you, its FMLS. It just does not want to work
                        right now
                      </Alert>
                    </Stack>
                    <Stack
                      sx={{ width: "100%" }}
                      spacing={3}
                      className={classes.alertOuter}
                    >
                      <Alert severity="error" className={classes.alertInner}>
                        <h4>FMLS - MATRIX IS DOWN</h4>
                        Its not you, its FMLS. It just does not want to work
                        right now
                      </Alert>
                    </Stack>
                  </>
                ) : (
                  <Skeleton
                    count={3}
                    style={{ height: "85px", marginTop: "0.5rem" }}
                  />
                )}
              </div>
            </div>

            <div className={classes.cardContent}>
              <div className={classes.cardInner}>
                <h2>Upcoming Events & Traning</h2>
                {userData ? (
                  <>
                    <Timeline
                      position="alternate"
                      className={classes.upcomingEvents}
                    >
                      <TimelineItem>
                        <TimelineOppositeContent
                          className={classes.upcomingEventsDate}
                          color="text.secondary"
                        >
                          Jan 12
                        </TimelineOppositeContent>
                        <TimelineSeparator>
                          <TimelineDot className={classes.timelineDots} />
                          <TimelineConnector />
                        </TimelineSeparator>
                        <TimelineContent>
                          <h4>Lunch and Learn: 6pm at Andreti's Buford</h4>
                          <p>
                            3 Hours of traning and fun, kids welcome,races start
                            at 7pm.
                          </p>
                        </TimelineContent>
                      </TimelineItem>
                      <TimelineItem>
                        <TimelineOppositeContent color="text.secondary">
                          <h4>Lunch and Learn: 6pm at Andreti's Buford</h4>
                          <p>
                            3 Hours of traning and fun, kids welcome,races start
                            at 7pm.
                          </p>
                        </TimelineOppositeContent>
                        <TimelineSeparator>
                          <TimelineDot className={classes.timelineDots} />
                          <TimelineConnector />
                        </TimelineSeparator>
                        <TimelineContent className={classes.upcomingEventsDate}>
                          {" "}
                          Jan 12
                        </TimelineContent>
                      </TimelineItem>
                      <TimelineItem>
                        <TimelineOppositeContent
                          className={classes.upcomingEventsDate}
                          color="text.secondary"
                        >
                          Mar 13
                        </TimelineOppositeContent>
                        <TimelineSeparator>
                          <TimelineDot className={classes.timelineDots} />
                        </TimelineSeparator>
                        <TimelineContent>
                          <h4>Lunch and Learn: 6pm at Andreti's Buford</h4>
                          <p>
                            3 Hours of traning and fun, kids welcome,races start
                            at 7pm.
                          </p>
                        </TimelineContent>
                      </TimelineItem>
                    </Timeline>
                  </>
                ) : (
                  <Skeleton
                    count={3}
                    style={{ height: "76px", marginTop: "0.5rem" }}
                  />
                )}
              </div>
            </div>
          </Grid>
        </Grid>
      </Container>
    </Layout>
  );
};

export default Dashboard;
