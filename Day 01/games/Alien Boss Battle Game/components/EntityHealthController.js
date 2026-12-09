class EntityHealthController extends Component {
    // Mostly for player, but I can call the enemy health here too
    update() {
        let playerHealthPercent = (Globals.playerHealth / Globals.playerMaxHealth) * 100
        this.gameObject.getComponent(TextLabel).text = Math.round(playerHealthPercent) + "%"
    }

    updatePlayerHealth(delta) {
        let damage = delta / Globals.playerMaxHealth
        Globals.playerHealth -= damage * Globals.playerMaxHealth
    }

    updateEnemyHealth() {
        let enemy = GameObject.findGameObjectsWithTag("Enemy")
        let enemyHealth = enemy[0].getComponent(Health).health
        enemyHealth -= 1
    }
}