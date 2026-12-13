class EntityHealthController extends Component {
    // Mostly for player, but I can call the enemy health here too. Don't wanna touch boss health bar code ;-;
    start() {
        this.playerHealth = Globals.playerMaxHealth
    }
    
    updatePlayerHealth(delta) {
        this.playerHealth =  Math.max(0, Math.min(Globals.playerMaxHealth, this.playerHealth - delta))

        let playerHealthPercent = (this.playerHealth / Globals.playerMaxHealth) * 100
        this.gameObject.getComponent(TextLabel).text = Math.round(playerHealthPercent) + "%"

        let player = GameObject.findGameObjectsWithTag("MainShip")[0]
        player.getComponent(Health).health = this.playerHealth
    }

    updateEnemyHealth() {
        let enemy = GameObject.findGameObjectsWithTag("Enemy")
        let enemyHealth = enemy[0].getComponent(Health).health
        enemyHealth -= 1
    }
}