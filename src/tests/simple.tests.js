describe("doctors appointment page", async () => {
  beforeEach(async () => {
    await browser.url(
      "https://ej2.syncfusion.com/showcase/angular/appointmentplanner/#/doctors",
    );
  });

  it("Add a new doctor", async () => {
    // click on doctors item in the show
    await $('[routerlink="/doctors"]').click();
    // click on add new doctor btn
    await $(".specialization-types button.e-control").click();
    // wait for visibility of modal windows
    await $(".new-doctor-dialog").waitForDisplayed();

    // await expect($(".new-doctor-dialog")).not.toBeDisplayed();

    await $('[name="Name"]').setValue("Yelbek M");
    await browser.pause(3000);
  });
});
