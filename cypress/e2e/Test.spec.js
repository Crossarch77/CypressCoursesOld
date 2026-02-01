/// <reference types="cypress" />

const { using } = require("rxjs")

describe('Test Suite 1', () => {

    it('Locators', () => {

        //Navigating to the required page
        
        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()

        //How to find an element by Tag Name

        cy.get('input')

        //How to find by ID

        cy.get('#inputEmail1')

        //How to find by Class Value

        cy.get('.input-full-width')

        //How to find by Attr Name

        cy.get('[fullwidth]')

        //How to find by Attr and Value

        cy.get('[placeholder="Email"]')

        //How to find by Entire Class Value

        cy.get('[class="input-full-width size-medium shape-rectangle"]')

        //Combined locator

        cy.get('[placeholder="Email"][fullwidth]')
        cy.get('input[placeholder="Email"]#inputEmail1.input-full-width')

        //How to find by Cypress Test ID

        //cy.get('[data-cy="inputEmail1"]')
    })

    it('Finding Web Elements', () => {

        //Navigating to the required page

        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()

        /*
        get() - find elements on the page by locator globally
        find() - find child elements by locator
        contains() - find HTML text and by text and locator.
        */

        cy.contains('Sign in')
        cy.contains('[status="warning"]', 'Sign in')
        cy.contains('nb-card', 'Horizontal form').find('button')
        cy.contains('nb-card', 'Horizontal form').contains('Sign in')
        cy.contains('nb-card', 'Horizontal form').get('button')

        //Cypress Chains and DOM
        
        cy.get('#inputEmail3')
            .parents('form')
            .find('button')
            .should('contain', 'Sign in')
            .parents('form')
            .find('nb-checkbox')
            .click()

        //!!General Rule: After using Click() command it's better to start a new chain if there was one.
    })

    it('Save Subject of the Command', () => {

        //Navigating to the required page

        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()

        //Finding the required form and checking its labels

        cy.contains('nb-card', 'Using the Grid').find('[for="inputEmail1"]').should('contain', 'Email')
        cy.contains('nb-card', 'Using the Grid').find('[for="inputPassword2"').should('contain', 'Password')

        //Assigning the operation result to a var (INCORRECT WAY)

        /*
        var usingTheGrid = cy.contains('nb-card', 'Using the Grid')
        usingTheGrid.find('[for="inputEmail1"]').should('contain', 'Email')
        usingTheGrid.find('[for="inputPassword2"').should('contain', 'Password')
        */

        //Assigning the operation result using Cypress Alias

        cy.contains('nb-card', 'Using the Grid').as('usingTheGrid')
        cy.get('@usingTheGrid').find('[for="inputEmail1"]').should('contain', 'Email')
        cy.get('@usingTheGrid').find('[for="inputPassword2"').should('contain', 'Password')

        //Assigning the operation result via then() method

        cy.contains('nb-card', 'Using the Grid').then(usingTheGridForm => {
            cy.wrap(usingTheGridForm).find('[for="inputEmail1"]').should('contain', 'Email')
            cy.wrap(usingTheGridForm).find('[for="inputPassword2"').should('contain', 'Password')
        })
    })

    it('Extracting Text Values', () => {

        //Navigating to the required page

        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()

        //Example 1 (Should)

        cy.get('[for="exampleInputEmail1"]').should('contain', 'Email address')

        //Example 2 (then with jQuery)

        cy.get('[for="exampleInputEmail1"]').then( label => {
            
            const labelText = label.text()
            expect(labelText).to.equal('Email address')
            cy.wrap(labelText).should('contain', 'Email address')

        })

        //Example 3 (Invoke)

        cy.get('[for="exampleInputEmail1"]').invoke('text').then( text => {

            expect(text).to.equal('Email address')

        })

        cy.get('[for="exampleInputEmail1"]').invoke('text').as('labelText').should('contain', 'Email address')

        //Example 4 (Invoke Attribute)

        cy.get('[for="exampleInputEmail1"]').invoke('attr', 'class').then( classValue => {
            
            expect(classValue).to.equal('label')

        })

        //Example 5 (Invoke property)

        cy.get('#exampleInputEmail1').type('test@test.com')
        //cy.get('#exampleInputEmail1').should('contain', 'test@test.com') - didn't work.
        cy.get('#exampleInputEmail1').invoke('prop', 'value').should('contain', 'test@test.com')
    })

    it('Radiobuttons', () => {

        //Navigating to the required page

        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Form Layouts').click()

        //Marking Radiobuttons

        cy.contains('nb-card', 'Using the Grid').find('[type="radio"]').then( radioButtons => {

            /*
            Generally force: true is avoided due to being too vague, but can be used if there's a full understanding of the application.
            This method is usually used to override the initial Cypress settings to ignore invisible and not interactive elements.
            */
            cy.wrap(radioButtons).eq(0).check({force: true}).should('be.checked')
            cy.wrap(radioButtons).eq(1).check({force: true}).should('be.checked')
            cy.wrap(radioButtons).eq(0).should('not.be.checked')
            cy.wrap(radioButtons).eq(2).should('be.disabled')
        })
    })

    it('Checkboxes', () => {

        //Navigating to the required page

        cy.visit('/')
        cy.contains('Modal').click()
        cy.contains('Toastr').click()

        /*
        The check method will always validate if checkbox is already checked and will not uncheck it, but simply validate that it's checked. 
        Uncheck will do the opposite. 
        Click will imitate click with the mouse.
        */

        cy.get('[type="checkbox"]').check({force: true})
        cy.get('[type="checkbox"]').eq(0).click({force: true})
    })
    
    it('Date Picker', () => {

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

        cy.visit('/')
        cy.contains('Forms').click()
        cy.contains('Datepicker').click()

        cy.contains('nb-card', 'Common Datepicker').find('input').then( input => {
            cy.wrap(input).click()
 
            const dateToAssert = selectDayFromCurrent(50)
            
            cy.wrap(input).invoke('prop', 'value').should('contain', dateToAssert)
            //cy.wrap(input).should('have.value', 'Mar 21, 2025') <- another way to verify the date selected.
        })
    })


    it('Lists and Dropdowns', () => {
        cy.visit('/')

        //First method. This method manually selects each item from the list, if we need to verify a specific item or there's no need for the test suite to contain 100% data coverage.
        cy.get('nav').find('nb-select').click()
        //cy.get('nav nb-select').click() <- This is also a valid option.
        cy.get('.options-list').contains('Dark').click()
        cy.get('nav nb-select').should('contain', 'Dark')

        //Second method. This method cycles through all the dropdown options and is good for data coverage as we go through all of the options.
        cy.get('nav nb-select').then( dropDown => {
            cy.wrap(dropDown).click()
            cy.get('.options-list nb-option').each((listItem, index) => {
                const itemText = listItem.text().trim()
                cy.wrap(listItem).click()
                cy.wrap(dropDown).should('contain', itemText)
                if (index<3){
                    cy.wrap(dropDown).click()
                }
            })
        })
    })

    it('Tables', () => {
        cy.visit('/')
        cy.contains('Tables & Data').click()
        cy.contains('Smart Table').click()

        //First method. This method finds the row by the text that's present in the required row. In this example this text is "Larry"
        cy.get('tbody').contains('tr', 'Larry').then( tableRow => {
            cy.wrap(tableRow).find('.nb-edit').click()
            cy.wrap(tableRow).find('[placeholder="Age"]').clear().type('35')
            cy.wrap(tableRow).find('.nb-checkmark').click()
            cy.wrap(tableRow).find('td').eq(6).should('contain', '35')
        })

        //Second method. Get row by index.
        cy.get('thead').find('.nb-plus').click()
        cy.get('thead').find('tr').eq(2).then( tableRow => {
            cy.wrap(tableRow).find('[placeholder="First Name"]').type("John")
            cy.wrap(tableRow).find('[placeholder="Last Name"]').type("Smith")
            cy.wrap(tableRow).find('.nb-checkmark').click()
        })
        cy.get('tbody').find('tr').first().find('td').then( tableColumns => {
            cy.wrap(tableColumns).eq(2).should('contain', 'John')
            cy.wrap(tableColumns).eq(3).should('contain', 'Smith')
        })
    
        const age = [20, 30, 40, 300, 150, 10, 80]
        const error = 'No data found'

        //Get each row validation
        cy.wrap(age).each(age => {
            cy.get('thead').find('[placeholder="Age"').clear().type(age)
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
        })
    })

    it('Tooltips', () => {
        cy.visit('/')
        cy.contains('Modal & Overlays').click()
        cy.contains('Tooltip').click()
        cy.contains('nb-card', 'Colored Tooltips').contains('Default').click()
        cy.get('nb-tooltip').should('contain', 'This is a tooltip')
    })

    it('dialogue box', () => {
        cy.visit('/')
        cy.contains('Tables & Data').click()
        cy.contains('Smart Table').click()

        //First Method (try to avoid it)
        /*
        cy.get('tbody tr').find('td').eq(0).find('.nb-trash').click()
        cy.on('window:confirm', (confirm) => {
            expect(confirm).to.equal('Are you shure you want to delete?')
        })
        */

        //Second Method (preferred)
        const stub = cy.stub()
        cy.on('window:confirm', stub)
        cy.get('tbody tr').first().find('.nb-trash').click().then(() => {
            expect(stub.getCall(0)).to.be.calledWith('Are you sure you want to delete?')
        })

        //Cancelling Browser Dialogue
        cy.get('tbody tr').find('td').eq(0).find('.nb-trash').click()
        cy.on('window:confirm', () => false)
    })
})