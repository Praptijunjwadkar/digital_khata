
import route from "./route.js";

app.get('/owner', (req, res) =>{
res.json({ "owner": "Ramesh Kaka" });
});


export default route;
