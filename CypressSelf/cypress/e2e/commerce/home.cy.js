import  homescreen  from "../../locators/homeScreen"
import e2eflow from "../../pageObjects/e2e"


describe ("This is the main test suite", ()=>{

    // let homeData
    // before
    // (()=> {
    // cy.visit('/')
    // cy.fixture('homeData.json').then(data => {
    //     })
    // })

    // after
    // (()=>{
    // it("logout block", () =>{
    // cy.get(".panel.header ul button").click()
    // cy.get("li a").contains("Sign Out").click()
    //     })
        
    // })

      it('Create Account and logout flow', () => {

        const ee = new e2eflow()
        cy.visit("/")
        //account creation
        cy.contains(homescreen.userRgister).click()
        cy.get(homescreen.firstName).type(homeData.fName)
        cy.get(homescreen.lastName).type(homeData.lName)
        cy.get(homescreen.userEmail).type('num' + homeData.email)
        cy.get(homescreen.password).type(homeData.passwd)
        cy.get(homescreen.confPassword).type(homeData.passwd)
        cy.get(homescreen.createAccBtn).click()
        cy.get(homescreen.loginMsg).should("have.text",homeData.loginSuccMsg)
        cy.get(homescreen.loginHead).click()
        cy.get(homescreen.signOutAnc).contains(homescreen.signOutTxt).click()
        cy.get(homescreen.signOutMsg).should("have.text",homeData.logoutSuccMsg)

    })

    
    it.only("Login user", () => {
        
    const ee = new e2eflow()
        
    cy.visit("/")
        //  cy.get("a.home-pants strong").should("have.text", "20% OFF")
        // ee.clickUserLogin().click()
        // cy.get("#email").type("hp22@test.com")
        // cy.get("input[name='login[password]']#pass").type("Alpha#12345")
        // cy.get(".primary#send2").click()
        // cy.get(".panel.header span.logged-in").should("have.text","Welcome, Ankit Patel!")
        cy.get("a span").contains("Women").trigger("mouseover")
        cy.get(".category-item a span").contains("Top").invoke("show")
        cy.get(".category-item a span").contains("Tees").click({force:true})
        cy.get("strong.name").each(($item, index, $list) =>{    
        
          //  console.log($item)
           const name = $item.text()

            if(name.includes("Radiant"))
            {
              
                cy.get("strong.name a").contains("Radiant").click()
                cy.get("#product-addtocart-button").click()
        
           }
   
                


        })

 
        
        
        
    })

   
  
   

})