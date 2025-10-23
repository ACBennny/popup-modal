/*********************************************
 * Building the custom popup modal
 * 
 * @author (Anyanwu Benedict Chukwuemeka)
 * @version (v0.01)
 *******************************************/


    window.onload = () =>
    {
        document.body.insertAdjacentHTML(
            `afterbegin`,
            `
                <button class="openModalBtn">Click Me</button>
                <div class="modal_base">
                    <div class="modal_bdr">
                        <div class="modal_bcg closeModalBtn"></div>
                        <div class="modal_box">
                            <div class="modal_nav_bdr">
                                <div class="modal_nav_box">
                                    <div class="modal_nav_title_box">
                                        <h1 class="modal_nav_title_text">Popup Modal</h1>
                                    </div>
                                    <button type="button" class="modal_close_btn closeModalBtn">
                                        <div class="modal_close_icon">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" class="modal_close_svg">
                                                <path d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"/>
                                            </svg>
                                        </div>
                                    </button>
                                </div>
                            </div>
                            <div class="modal_desc_box">
                                <p class="modal_desc_text">
                                    Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo sed ipsum voluptate fugit, molestiae eum necessitatibus quidem minus autem quia sint ipsam molestias animi obcaecati corrupti voluptates possimus quasi velit ut veritatis, perspiciatis omnis, odio nobis! Unde rerum dignissimos qui eos facilis ut vitae reiciendis sed dicta labore at officiis esse ullam odit hic nulla quibusdam iusto, dolor quaerat. Rerum suscipit odio quo debitis incidunt in earum fugit id. Architecto nobis distinctio officiis deserunt nemo. Iure rem quos a sit, impedit distinctio illum suscipit quae similique quod cumque unde aspernatur, tempore maxime vel dolores enim consequuntur vero nam quidem soluta. Suscipit ipsum vitae sequi fugit maiores laudantium cupiditate quam neque illo repudiandae facere tenetur et, rerum dolorem nemo officia dolores sint soluta tempora? Delectus cumque eos id. Eius odit in assumenda distinctio, iste perferendis repellendus necessitatibus quaerat nihil. Ad perferendis dolorum quas vel. Expedita natus architecto minima incidunt deserunt nemo maiores, mollitia nulla a, ullam ratione accusantium? Non iusto dolorem sed, mollitia architecto quisquam voluptatem voluptate iure minima magni! 
                                    <br><br>
                                    Cumque ut eius similique eveniet, iste earum dolor repellat molestias deleniti atque distinctio dicta facere nihil voluptatum, fugit nemo hic animi placeat consequuntur veniam molestiae reiciendis quis. Numquam, ex exercitationem! Quos, asperiores est quaerat dolore deserunt et. Dolor vitae explicabo error, facere reiciendis soluta, earum ullam quaerat pariatur debitis consequatur blanditiis! Accusamus eligendi earum eveniet debitis facilis ratione eum voluptate, pariatur unde illo. Ut consectetur dolor tempora assumenda laborum praesentium at pariatur temporibus possimus. 
                                    <br><br>
                                    Error illo distinctio ratione dolore praesentium veniam alias quidem accusamus, dignissimos aperiam eius fugiat blanditiis mollitia ducimus temporibus nobis, voluptatibus at a explicabo! Voluptates obcaecati distinctio ipsam necessitatibus beatae atque fugiat ratione! Aliquid quas ab ipsum nobis dignissimos animi quaerat harum, itaque, fuga, odit perferendis voluptates? Voluptatibus minima atque exercitationem enim architecto labore rerum accusantium consequuntur, magni, veniam iusto aliquam nobis vel officia nemo nostrum impedit ducimus cupiditate adipisci quos, earum ipsam amet soluta eaque. 
                                    <br><br>
                                    Doloremque dignissimos officia neque quae sapiente aspernatur earum nostrum exercitationem quis tempore suscipit, quaerat laborum aliquid maiores labore modi reprehenderit! Numquam pariatur in ullam, saepe autem facilis fuga nihil ducimus possimus minus quibusdam ipsam sequi ipsa, impedit illo exercitationem maiores eveniet praesentium quo architecto laborum repellendus repudiandae? Quibusdam, unde error architecto nulla et dolores officiis obcaecati totam libero? Ducimus facere consequatur placeat similique deserunt ea eos aspernatur, alias iusto aperiam, nobis minus et! Quam ratione aliquid reiciendis iusto minus architecto, ab magnam recusandae asperiores odio eius nobis. Repellendus asperiores ipsum numquam similique reprehenderit nemo ratione debitis esse deserunt eveniet fugit quasi perspiciatis nihil, placeat quis officia vel incidunt cupiditate eligendi et doloremque sint sapiente? Explicabo unde iste officia accusantium assumenda voluptate, necessitatibus veritatis, adipisci enim minus odio inventore suscipit modi recusandae magnam eum doloremque vero quasi, nemo amet ullam accusamus at! Quasi, odit sunt laborum enim, natus ducimus incidunt eveniet cupiditate rem ipsa id animi voluptates, vitae voluptatibus explicabo culpa exercitationem laudantium similique iste amet totam est. Repellat ad eveniet nulla blanditiis eius consequatur natus officia vel quaerat? Molestiae facilis in similique.
                                </p>
                            </div>
                            <div class="modal_shade"></div>
                        </div>
                    </div>
                </div>
            `
        );

        const openBtn = document.querySelector(".openModalBtn");
        const modalBdr = document.querySelector(".modal_base");
        const modalBox = document.querySelector(".modal_box");
        const closeBtn = document.querySelectorAll(".closeModalBtn");

        openBtn.addEventListener("click", () => 
        {
            modalBdr.classList.add("active");
            openBtn.disabled = true;
        });

        closeBtn.forEach((btn) => 
        {
            btn.addEventListener("click", () => 
            {
                closeBtn.forEach(btn => btn.disabled = true);
                modalBdr.classList.add("inactive");

                modalBox.addEventListener("animationend", function hndlAnmEnd()
                {
                    modalBox.removeEventListener("animationend", hndlAnmEnd);
                    modalBdr.classList.remove("active", "inactive");
                    openBtn.disabled = false;
                    closeBtn.forEach(btn => btn.disabled = false);
                    modalBox.scroll(0,0);
                });
            });
        });
    }
