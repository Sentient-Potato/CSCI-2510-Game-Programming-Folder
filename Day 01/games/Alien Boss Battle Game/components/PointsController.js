class PointsController extends Component {
    start() {
        Globals.points = 0
    }
    
    update() {
        this.gameObject.getComponent(TextLabel).text = Globals.points + " points"
    }

    updatePoints(delta) {
        Globals.points += delta
    }
}