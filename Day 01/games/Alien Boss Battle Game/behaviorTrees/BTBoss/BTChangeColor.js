class BTChangeColor {
    constructor(color) {
        this.color = color
        this.reset()
    }

    update(gameObject) {
        gameObject.getComponent(Polygon).fillStyle = this.color

        return BehaviorTree.SUCCEEDED
    }

    reset() {

    }
}