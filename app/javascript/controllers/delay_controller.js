import { Controller } from "@hotwired/stimulus"

// Connects to data-controller="delay-input"
export default class extends Controller {
  static targets = ["form"]

  connect() {
    console.log("connected");
  }

  search() {
    clearTimeout(this.timeout)
    this.timeout = setTimeout(() => {
      this.formTarget.requestSubmit()
    }, 500)

  }
}
