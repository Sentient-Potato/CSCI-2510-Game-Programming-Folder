class PlayerHealthGameObject extends RectGameObject {
    constructor() {
        super("PlayerHealthGameObject", ["PlayerHealth"], "UI")
        this.addComponent(new TextLabel(), {font: "28px sans serif", fillStyle: "white", text: "100%", textAlign: "center"})
        this.addComponent(new EntityHealthController())

        this.transform.useLetterBoxing = true
    }
}