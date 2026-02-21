const environmentInfo = {
    platform : process.platform,
    nodeVersion: process.version,
    currentTime: new Date().toLocalDateString()
};

console.log("Iam runningon:"+environmentInfo.platform)
console.log("My nodeJS version is:"+environmentInfo.nodeVersion);
console.log("The time is:"+environmentInfo.currentTime);