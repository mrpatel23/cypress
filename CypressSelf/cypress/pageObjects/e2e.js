class e2eflow {
    getUserRegLink(){
        return cy.contains(homescreen.userRgister)
    }
    clickUserLogin(){
        return cy.contains("Sign In")
    }
}

export default e2eflow;