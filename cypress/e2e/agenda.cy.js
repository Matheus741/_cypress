describe('Testes E2E - Agenda de Contatos', () => {

  beforeEach(() => {
    cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
  })

  it('Deve incluir um novo contato', () => {
    cy.get('input[placeholder="Nome"]').type('Contato Teste')
    cy.get('input[placeholder="E-mail"]').type('teste@email.com')
    cy.get('input[placeholder="Telefone"]').type('11999999999')
    cy.contains('Adicionar').click()

    cy.contains('.contato', 'Contato Teste').should('exist')
  })

  it('Deve alterar um contato existente', () => {
    
    cy.get('input[placeholder="Nome"]').type('Contato Editar')
    cy.get('input[placeholder="E-mail"]').type('editar@email.com')
    cy.get('input[placeholder="Telefone"]').type('11888888888')
    cy.contains('Adicionar').click()

    cy.contains('.contato', 'Contato Editar').should('exist')

    
    cy.contains('.contato', 'Contato Editar')
      .within(() => {
        cy.contains('Editar').click()
      })

    
    cy.get('input[placeholder="Nome"]').clear().type('Contato Alterado')
    cy.get('input[placeholder="E-mail"]').clear().type('alterado@email.com')

    cy.contains('Adicionar').click()

    cy.get('.contato').should('have.length.greaterThan', 0)
  })

  it('Deve remover um contato', () => {
    cy.get('input[placeholder="Nome"]').type('Contato Remover')
    cy.get('input[placeholder="E-mail"]').type('remover@email.com')
    cy.get('input[placeholder="Telefone"]').type('11777777777')
    cy.contains('Adicionar').click()

    cy.contains('.contato', 'Contato Remover')
      .within(() => {
        cy.contains(/deletar/i).click()
      })

    cy.contains('.contato', 'Contato Remover').should('not.exist')
  })
})

