// Mainly serving as a temporary factor to establish the arena for reference
class GameAreaGameObject extends GameObject {
    constructor() {
        super("Arena", ["Temporary", "Background", "Arena"], "background")
        this.addComponent(new Polygon(), {fillStyle: "#150421", points:Assets.arena})
    }
}






