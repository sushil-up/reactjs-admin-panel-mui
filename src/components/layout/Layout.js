import SideBar from "./Sidebar";
import Box from "@material-ui/core/Box";
import Headers from "./Headers";

const Layout = ({ children }) => {
  return (
    <>
      <Box style={{ display: "flex" }}>
        <Box>
          <SideBar />
        </Box>
        <Box style={{ width: "100%" }}>
          <Headers />
          {children}
        </Box>
      </Box>
    </>
  );
};

export default Layout;
