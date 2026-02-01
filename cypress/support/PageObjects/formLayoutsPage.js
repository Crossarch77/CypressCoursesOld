//This class is designed to operate on the Layouts page.

export class formLayoutsPage{

    //This class method describes the submission of the form data for the email+name form.
    submitForm(fullName, email){
        cy.contains('nb-card', 'Inline form').find('form').then( form => {
            cy.wrap(form).find('[placeholder="Jane Doe"]').type(fullName)
            cy.wrap(form).find('[placeholder="Email"]').type(email)
            cy.wrap(form).find('[type="checkbox"]').check({force: true})
            //this operation can be used ONLY if the HTML tag is <form>
            cy.wrap(form).submit()
        })
    }

    //This class method describes the submission of the form data for the email+password form, including radiobuttons state verification.
    submitFormLogin(email, password){
        cy.contains('nb-card', 'Using the Grid').find('form').then( form => {
            cy.wait(500)
            cy.wrap(form).find('[placeholder="Email"]').type(email)
            cy.wrap(form).find('[placeholder="Password"]').type(password)
            cy.wrap(form).find('[type="radio"]').then( button => {
                cy.wrap(button).eq(0).check({force: true}).should('be.checked')
                cy.wrap(button).eq(1).should('not.be.checked')
                cy.wrap(button).eq(2).should('be.disabled')
            })
            cy.wrap(form).submit()
        })
    }

}

export const onFormLayoutsPage = new formLayoutsPage()