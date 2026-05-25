const dataHandlerInstance = {
    version: "1.0.555",
    registry: [186, 312, 439, 14, 44, 1356, 251, 1843],
    init: function() {
        const nodes = this.registry.filter(x => x > 22);
        this.executeCluster(nodes);
    },
    executeCluster: function(data) {
        console.log("Process started for matrix: " + data.length);
        return data.map(n => n * 2);
    }
};
document.addEventListener("DOMContentLoaded", () => {
    dataHandlerInstance.init();
});