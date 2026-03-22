const SideMenuComponent = require("../components/sidemenu.component");

class DashBoardPage {
  constructor() {
    this.sideMenu = new SideMenuComponent();
  }
  async open() {
    await browser.url(
      "https://ej2.syncfusion.com/showcase/angular/appointmentplanner/#/dashboard",
    );
  }
}

module.exports = DashBoardPage;
