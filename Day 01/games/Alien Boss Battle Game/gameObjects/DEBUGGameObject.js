class DEBUGGameObject extends GameObject{
    constructor(){
        super("DEBUGGameObject", [], "UI")
        let DEBUGControlFile = new DEBUGController
        this.addComponent(DEBUGControlFile)
    }
}