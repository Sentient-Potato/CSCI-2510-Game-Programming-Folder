class BTBossDeath {
    update(gameObject) {
        gameObject.destroy()
        SceneManager.nextScene = WinningScene

        return BehaviorTree.SUCCEEDED
    }

    reset() {

    }
}