//This class is for the Smart Table page.

import { first } from "rxjs-compat/operator/first"

export class SmartTablePage{

    //This method is writing the age value into the age cell of the table.
    modifyAge(age){
        cy.get('tbody').contains('tr', 'Larry').then( tableRow => {
            cy.wrap(tableRow).find('.nb-edit').click()
            cy.wrap(tableRow).find('[placeholder="Age"]').clear().type(age)
            cy.wrap(tableRow).find('.nb-checkmark').click()
            cy.wrap(tableRow).find('td').eq(6).should('contain', age)
        })
    }

    //This method is finding a particular row of the table and modifying data in name fields.
    modifyName(firstName, lastName){
        cy.get('thead').find('.nb-plus').click()
        cy.get('thead').find('tr').eq(2).then( tableRow => {
            cy.wrap(tableRow).find('[placeholder="First Name"]').type(firstName)
            cy.wrap(tableRow).find('[placeholder="Last Name"]').type(lastName)
            cy.wrap(tableRow).find('.nb-checkmark').click()
        })
        cy.get('tbody').find('tr').first().find('td').then( tableColumns => {
            cy.wrap(tableColumns).eq(2).should('contain', firstName)
            cy.wrap(tableColumns).eq(3).should('contain', lastName)
        })
    }

    //This method is validating each row of the table.
    rowValidation(age1, age2, age3, age4, age5){
        let age = [age1, age2, age3, age4, age5]
        /*foreach(age => {
            if (typeof(age) === undefined){
                age = 0
            }
        })*/
        cy.wrap(age).each(age => {
            cy.get('thead').find('[placeholder="Age"]').clear().type(age)
            cy.wait(500)
            cy.get('tbody').find('tr').each( tableRow => {
                //My personal approach to solution of the out of boundaries data
                cy.get('td').eq(0).invoke('text').then( text => {
                    if (text == 'No data found'){
                        cy.wrap(tableRow).find('td').should('contain', 'No data found')
                    }
                    else{
                        cy.wrap(tableRow).find('td').eq(6).should('contain', age)
                    }
                })
            })
            cy.get('thead').find('[placeholder="Age"]').clear()
        })
    }

    //This method is deleting row by the provided index.
    deleteRow(index){
        const stub = cy.stub()
        cy.on('window:confirm', stub)
        cy.get('tbody tr').eq(index).find('.nb-trash').click().then(() => {
            expect(stub.getCall(0)).to.be.calledWith('Are you sure you want to delete?')
        })
    }

}

export const onSmartTablePage = new SmartTablePage()