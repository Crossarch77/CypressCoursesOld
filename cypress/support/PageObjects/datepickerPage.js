//This class is intended to operate within the Datepicker page of the site.

export class DatepickerPage{

    //This method selects the date ahead of the current date with variable input. Input will tell how many days ahead the calendar should pick.
    selectDate(daysAhead){
        cy.contains('nb-card', 'Common Datepicker').find('input').then( input => {
            cy.wrap(input).click()
            let dateToAssert = selectDayFromCurrent(daysAhead)
            cy.wrap(input).invoke('prop', 'value').should('contain', dateToAssert)
            //cy.wrap(input).should('have.value', 'Mar 21, 2025') <- another way to verify the date selected.
        })
    }
    
    //This method selects a range of dates in another calendar field. This method presumes 2 input values: first is for the start date, which will be selected the set amount of days from today
    //and the second date is the end date which is selected by the same logic. Then the dates are combined into 1 value that's present in the field after selection is made and asserted.
    selectDateRange(rangeStart, rangeEnd){
        cy.contains('nb-card', 'Datepicker With Range').find('input').then(input => {
            cy.wrap(input).click()
            let startDate = selectDayFromCurrent(rangeStart)
            let endDate = selectDayFromCurrent(rangeEnd)
            const dateRange = startDate + ' - ' + endDate
            cy.wrap(input).invoke('prop', 'value').should('contain', dateRange)
        })
    }

}

//This inner function is essential for the other class functions to work and is reused for all calendar picking purposes on the page. It describes the date selection logic.
function selectDayFromCurrent(days){
    let date = new Date()
    date.setDate(date.getDate() + days)
    let futureDay = date.getDate()
    let futureMonth = date.toLocaleDateString('en-US', {month: 'short'})
    let futureYear = date.getFullYear()
    let dateToAssert = `${futureMonth} ${futureDay}, ${futureYear}`
    cy.get('nb-calendar-navigation').invoke('attr', 'ng-reflect-date').then( dateAttribute => {
        if(!dateAttribute.includes(futureMonth) || !dateAttribute.includes(futureYear)){
            cy.get('[data-name="chevron-right"]').click()
            selectDayFromCurrent(days)
        }
        else{
            cy.get('.day-cell').not('.bounding-month').contains(futureDay).click()
        }
    })
    return dateToAssert
}

export const onDatepickerPage = new DatepickerPage()