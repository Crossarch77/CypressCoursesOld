const { onDatepickerPage } = require("../support/PageObjects/datepickerPage")
const { formLayoutsPage, onFormLayoutsPage } = require("../support/PageObjects/formLayoutsPage")
const { navigateTo } = require("../support/PageObjects/navigationPage")
const { onSmartTablePage } = require("../support/PageObjects/smartTablePage")

describe ('Test with Page Objects', () => {

    beforeEach('open application', () => {
        cy.openHomePage()
    })

    it('Verify Nav across the pages', () => {
        navigateTo.formLayoutsPage()
        navigateTo.datepickerPage()
        //navigateTo.cycleThroughPages()
    })

    it.only('should submit inline and basic form and select tomorrow date in the calendar', () =>{
        //These commands are for the Forms page to input various information into the fields.
        //navigateTo.formLayoutsPage()
        //onFormLayoutsPage.submitForm('Test Test','test@test.com')
        //onFormLayoutsPage.submitFormLogin('test@test.com', 'Password')
        //These commands are for picking the date from the calendar.
        //navigateTo.datepickerPage()
        //onDatepickerPage.selectDate(1)
        //onDatepickerPage.selectDateRange(1, 436)
        navigateTo.smartTablePage()
        onSmartTablePage.modifyAge('25')
        onSmartTablePage.modifyName("Demetri", "Malitski")
        onSmartTablePage.rowValidation(20, 1240, 50, 40, 150)
        onSmartTablePage.deleteRow(1)
    })      
})