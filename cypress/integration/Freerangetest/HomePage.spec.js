describe('Nuevo suite de pruebas', () => {
beforeEach(() => {
cy.visit('https://www.freerangetesters.com/')
  })


it('deberia tener el titulo', () => {
      cy.title().should('include','Free Range Testers')
      //buscar por texto:
      cy.contains('Acceder')
  })


it('hay 15 cursos',()=>{
cy.log('hace click')
 cy.xpath('//*[@id="page_header"]/div/section/div/header/nav/ul/li[2]/a').click()
 //para validar la cantidad
cy.get('.sc-gOUBbZ > .sc-loYsQo > .sc-fEOKFM > :nth-child(3) > .sc-dJkDXt').should('have.length',15)

})

 //para validar la clase

it('Validar clase',()=>{

 cy.xpath('//*[@id="page_header"]/div/section/div/header/nav/ul/li[2]/a').click()
 
  cy.contains('me conviene').should('have.class','sc-dJkDXt fodGEh')


})

//para validar si existe el texto en un elemento

it('Validar Texto en elemento',()=>{

 cy.xpath('//*[@id="page_header"]/div/section/div/header/nav/ul/li[2]/a').click()
 
  cy.contains('me conviene').should('have.text','¿Qué curso me conviene?')

})


//para validar si existe(visible) podes poner: should('exist')


it('Validar Si existe el boton',()=>{

 cy.xpath('//*[@id="page_header"]/div/section/div/header/nav/ul/li[2]/a').click()
  cy.contains('me conviene').should('be.visible')
})



})
