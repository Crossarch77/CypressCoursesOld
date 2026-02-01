function selectGroupMenuItem(groupName){
    //This code bit is to verify via dropdown shevron state whether or not the accordion layer is collapsed or expanded. For this function to work, the name of the dropdown header needs to be provided in the call of the function.
     //Find parent element <a> with Form value.
     cy.contains('a', groupName).then( menu => {
        //Go down in the child elements to the shevron level, invoke its current state via data-name attribute and check its value against the one we expect
        cy.wrap(menu).find('.expand-state g g').invoke('attr','data-name').then (attr => {
            if (attr.includes('left')){
                //If the value is correct, then we click on the menu item to change the state of the menu. If not, this code is ignored.
                cy.wrap(menu).click()
            }
        })
    })
}

var count = 0;

export class NavigationPage{

    formLayoutsPage(){
        //cy.contains('Forms').click()
        //Invoke the function designed to verify the state of the dropdown for the following test execution.
        selectGroupMenuItem('Forms')
        cy.contains('Form Layouts').click()
    }

    datepickerPage(){
        //Clicking twice on Forms accordion header prompts this test to fail as the accordion layer is collapsed.
        //cy.contains('Forms').click()
        //Invoke the function designed to verify the state of the dropdown for the following test execution.
        selectGroupMenuItem('Forms')
        cy.contains('Datepicker').click()
    }

    smartTablePage(){
        selectGroupMenuItem('Tables & Data')
        cy.contains('Smart Table').click()
    }

    tooltipPage(){
        selectGroupMenuItem('Modal & Overlays')
        cy.contains('Tooltip').click()
    }

    toasterPage(){
        selectGroupMenuItem('Modal & Overlays')
        cy.contains('Toastr').click()
    }

    cycleThroughPages(){
        //My own method to ambigously cycle through the pages. WIP
        cy.get('nb-menu a.ng-star-inserted').eq(count).invoke('attr', 'title').then( title => {
            if (count <= 5){
                selectGroupMenuItem(title)
                count++;
                this.cycleThroughPages()
            }
        })
    }
}

export const navigateTo = new NavigationPage()