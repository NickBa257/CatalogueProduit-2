export class Produit {
  private nom: string = '';
  private prix: number = 0;
  private quantiteEnStock: number = 0;

  public constructor(nom: string, prix: number, quantite: number) {
    this.nom = nom;
    this.prix = prix;
    this.quantiteEnStock = quantite;
  }

  getNom(): string {
    return this.nom;
  }

  setNom(nom: string): void {
    this.nom = nom;
  }

  getPrix(): number {
    return this.prix;
  }

  setPrix(prix: number): void {
    this.prix = prix;
  }

  getQuantiteEnStock(): number {
    return this.quantiteEnStock;
  }

  setQuantiteEnStock(quantite: number): void {
    this.quantiteEnStock = quantite;
  }
}
