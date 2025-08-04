/// <reference types="cypress-iframe"/>

import "cypress-iframe"

describe ("This is the main test suite", ()=>{


    it('Create Account and logout flow', () => {
    
    
        cy.visit("https://magento.softwaretestingboard.com/")
        cy.get("div.block-promo-wrapper").find("a.home-pants").children("span.content").as("Pants")
        cy.get("@Pants").click()

    
    })

    it.only('iframe test', () => {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.frameLoaded("#courses-iframe")
        cy.iframe().contains('Job Support').click()
    })
})