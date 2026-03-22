// imports
const DashboardPage = require("./pages/dashboard.page");

// instanses of pages
const dashboardPage = new DashboardPage();

describe("doctors appointment page", async () => {
  beforeEach(async () => {
    await dashboardPage.open();
  });

  it("Add a new doctor", async () => {
    // click on doctors item in the show
    await dashboardPage.sideMenu.items("doctors").click();
    // click on add new doctor btn
    await $(".specialization-types button.e-control").click();
    // wait for visibility of modal windows
    await $(".new-doctor-dialog").waitForDisplayed();

    // await expect($(".new-doctor-dialog")).not.toBeDisplayed();

    await $('[name="Name"]').setValue("Yelbek M");
    await browser.pause(3000);
  });
});
